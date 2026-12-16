alter table pd_duel.battles add column if not exists reactions jsonb default '{}',add column if not exists broadcast uuid,add column if not exists live_at timestamptz;
create or replace function public.pd_wars(keyhash text,op text,arg jsonb default '{}') returns jsonb
language plpgsql security definer set search_path=pg_catalog,pd_duel as $$
declare u uuid; r campaigns; f battles; c text:=upper(arg->>'code'); side int; t int:=(arg->>'turn')::int;
begin
select id into u from staff where token=keyhash;
if u is null then raise exception 'Sign in with your game recovery key.';end if;
if op='spectate' then
 select * into f from battles where broadcast=(arg->>'invite')::uuid and result is not null and live_at>now()-interval '15 min';
 if not found then raise exception 'This screening has ended.';end if;
 return jsonb_build_object('code',f.code,'turn',f.turn,'latest',f.turn,'side',0,'viewer',true,'elapsed',extract(epoch from now()-f.live_at),'state',f.state,'result',f.result,'armies',jsonb_build_array(f.a,f.b),'names',jsonb_build_array('Blue','Red'));
end if;
if op='list' then
 return (select coalesce(jsonb_agg(x),'[]') from (select code,turn,r1.state->>'mode' as mode,updated,case when r1.blue=u then s2.name else s1.name end as rival,case when result is not null then 'Replay ready' when (case when r1.blue=u then a else b end) is not null then 'Waiting' else 'Deploy' end status from campaigns r1 join battles using(code,turn) join staff s1 on s1.id=r1.blue left join staff s2 on s2.id=r1.red where u in (blue,red) order by updated desc limit 40)x);
end if;
if op='board' then
 return (select coalesce(jsonb_agg(x),'[]') from (select s.name,s.id=u as mine,count(*) filter(where played>now()-interval '48 hours' and (result->>'winner')::int=case when s.id=h.blue then 0 else 1 end) wins,count(*) filter(where played>now()-interval '48 hours') games,count(*) career,count(*) filter(where (result->>'winner')::int=case when s.id=h.blue then 0 else 1 end) totalwins,count(*) filter(where (result->>'winner')::int=case when s.id=h.blue then 1 else 0 end) losses from staff s join campaigns h on s.id in(h.blue,h.red) join battles d on d.code=h.code where result is not null group by s.id order by wins desc,games asc limit 100)x);
end if;
if op='host' then
 insert into campaigns(blue,state) values(u,arg->'state') returning * into r;
 c=r.code;insert into battles(code,turn,state) values(c,1,r.state);
else
 select * into r from campaigns where code=c for update;
 if r.code is null then raise exception 'Unknown room code.';end if;
 if op='join' and r.blue<>u and r.red is null then update campaigns set red=u,updated=now() where code=c returning * into r; end if;
 if r.blue<>u and r.red is distinct from u then raise exception 'Both seats are taken.';end if;
end if;
side:=case when r.blue=u then 0 else 1 end;
if op in ('submit','resolve','next') and t is distinct from r.turn then raise exception 'The round changed. Reopen the room.';end if;
select * into f from battles where code=c and turn=coalesce(t,r.turn);
if f.turn is null then raise exception 'Round not found.';end if;
if op='decide' then
 if t is distinct from r.turn or f.a is not null or f.b is not null or f.state->>'revision' is distinct from arg->>'revision' or (f.state->>'actor')::int is distinct from side then raise exception 'Turn changed. Reopen this room.';end if;
 update battles set state=arg->'state' where code=c and turn=t returning * into f;
 update campaigns set updated=now(),state=f.state where code=c;
elsif op='react' and f.result is not null then
 update battles set reactions=jsonb_set(reactions,array[side::text],arg->'reaction') where code=c and turn=t returning * into f;
elsif op='screen' and f.result is not null then
 update battles set broadcast=gen_random_uuid(),live_at=now() where code=c and turn=t returning * into f;
elsif op='submit' then
 if side=0 and f.a is null then update battles set a=arg->'army' where code=c and turn=t returning * into f;
 elsif side=1 and f.b is null then update battles set b=arg->'army' where code=c and turn=t returning * into f;
 end if;
 update campaigns set updated=now() where code=c;
elsif op='resolve' and f.result is null and f.a is not null and f.b is not null then
 update battles set result=arg->'result',played=now() where code=c and turn=t returning * into f;
 update campaigns set updated=now(),state=arg->'next' where code=c returning * into r;
elsif op='next' and f.result is not null and coalesce((r.state->>'done')::boolean,false)=false then
 update campaigns set turn=turn+1,updated=now() where code=c returning * into r;
 insert into battles(code,turn,state) values(c,r.turn,r.state) returning * into f;
end if;
return jsonb_build_object('reactions',f.reactions,'invite',case when op='screen' then f.broadcast end,'code',c,'side',side,'turn',f.turn,'latest',r.turn,'state',f.state,'names',jsonb_build_array((select name from staff where id=r.blue),(select name from staff where id=r.red)),'locked',jsonb_build_array(f.a is not null,f.b is not null),'armies',jsonb_build_array(case when side=0 or f.b is not null then f.a end,case when side=1 or f.a is not null then f.b end),'result',f.result,'next',case when f.result is not null and f.turn=r.turn then r.state end);
end $$;
revoke all on function public.pd_wars(text,text,jsonb) from public,anon,authenticated;
grant execute on function public.pd_wars(text,text,jsonb) to service_role;
