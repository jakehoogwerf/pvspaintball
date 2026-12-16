create schema pd_duel;
create table pd_duel.staff(id uuid primary key default gen_random_uuid(), token text unique not null, name text not null, base jsonb default '{}', wins int default 0, losses int default 0, games int default 0, streak int default 0, best int default 0);
create table pd_duel.rooms(code text primary key, host uuid, guest uuid, topic uuid default gen_random_uuid(), created timestamptz default now());
create table pd_duel.results(match uuid primary key, a uuid,b uuid,winner uuid,played timestamptz default now());
create function public.pd_play(keyhash text,op text,arg jsonb default '{}') returns jsonb language plpgsql security definer set search_path=pd_duel,pg_catalog as $$
declare p staff; r rooms; w uuid; c text:=upper(arg->>'code');
begin
if keyhash is null or length(keyhash)<>64 then raise exception 'Invalid key'; end if;
if op='new' then insert into staff(token,name) values(keyhash,left(arg->>'name',16)); end if;
select * into p from staff where token=keyhash;
if p.id is null then raise exception 'Unknown account key'; end if;
if op='base' then update staff set base=arg where id=p.id; end if;
if op='host' then insert into rooms(code,host) values(upper(left(replace(gen_random_uuid()::text,'-',''),8)),p.id) returning * into r;
elsif op in ('join','finish') then
select * into r from rooms where code=c and created>now()-interval '48 hours' for update;
if r.host is null then raise exception 'Room missing or expired'; end if;
if op='join' and r.guest is null and r.host<>p.id then update rooms set guest=p.id where code=c returning * into r; end if;
if p.id<>r.host and p.id is distinct from r.guest then raise exception 'Room full'; end if;
if op='finish' then
if p.id<>r.host or r.guest is null then raise exception 'Only the host can score'; end if;
w:=case arg->>'win' when '0' then r.host when '1' then r.guest end;
insert into results values((arg->>'match')::uuid,r.host,r.guest,w,now()) on conflict do nothing;
if found then update staff set games=games+1,wins=wins+case when id=w then 1 else 0 end,losses=losses+case when id<>w then 1 else 0 end,streak=case when id=w then streak+1 else 0 end,best=greatest(best,case when id=w then streak+1 else 0 end) where id in(r.host,r.guest); end if;
end if;
end if;
if op='board' then return (select coalesce(jsonb_agg(t),'[]') from (select name,count(*) filter(where winner=id) wins,count(*) games from staff join results on id in(a,b) where played>now()-interval '48 hours' group by id order by wins desc,games asc limit 20)t); end if;
return jsonb_build_object('me',to_jsonb(p)-'token','room',to_jsonb(r));
end $$;
revoke all on function public.pd_play(text,text,jsonb) from public;
grant execute on function public.pd_play(text,text,jsonb) to anon,authenticated;
