// Supabase carries invitations and fallback traffic. No third-party ICE servers.
export function localLink(host, relay, receive) {
  let pc,
    channel,
    nonce,
    closed = false,
    attempt = 0,
    seen = 0;
  function reset() {
    const prev = pc;
    channel = null;
    pc = null;
    prev?.close();
  }
  function bind(dc) {
    channel = dc;
    dc.onopen = () => {
      if (channel === dc) seen = performance.now();
    };
    dc.onmessage = (event) => {
      if (channel !== dc) return;
      seen = performance.now();
      receive(JSON.parse(event.data));
    };
  }
  async function negotiate(m) {
    if (closed || !globalThis.RTCPeerConnection) return;
    if (
      m.kind === "answer" &&
      host &&
      nonce === m.nonce &&
      pc?.signalingState === "have-local-offer"
    ) {
      await pc.setRemoteDescription(m.sdp);
      return;
    }
    if (host ? m.kind !== "request" : m.kind !== "offer") return;
    reset();
    const peer = (pc = new RTCPeerConnection({ iceServers: [] }));
    nonce = m.nonce;
    if (host)
      bind(
        peer.createDataChannel("duel", { ordered: false, maxRetransmits: 0 }),
      );
    else {
      peer.ondatachannel = (e) => {
        if (peer === pc) bind(e.channel);
      };
      await peer.setRemoteDescription(m.sdp);
    }
    await peer.setLocalDescription();
    if (peer.iceGatheringState !== "complete")
      await new Promise((resolve) => {
        peer.onicegatheringstatechange = () => {
          if (peer.iceGatheringState === "complete") resolve();
        };
        setTimeout(resolve, 1500);
      });
    if (peer === pc)
      relay({
        type: "link",
        kind: host ? "offer" : "answer",
        nonce,
        sdp: peer.localDescription.toJSON(),
      });
  }
  function active() {
    return channel?.readyState === "open" && performance.now() - seen < 1650;
  }
  function request() {
    if (host || closed || active() || !globalThis.RTCPeerConnection) return;
    if (attempt++ < 4 || attempt % 6 === 0)
      relay({ type: "link", kind: "request", nonce: crypto.randomUUID() });
  }
  const timer = setInterval(request, 4000);
  return {
    request,
    active,
    signal: (m) => negotiate(m).catch(() => {}),
    send(m) {
      if (active() && channel.bufferedAmount < 32768) {
        try {
          channel.send(JSON.stringify(m));
          return;
        } catch {}
      }
      relay(m);
    },
    close() {
      closed = true;
      clearInterval(timer);
      reset();
    },
  };
}
