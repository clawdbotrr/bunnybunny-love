export const onRequestGet = async (): Promise<Response> =>
  Response.json({
    ok: true,
    service: 'bunnybunny.love',
    stage: 'stage-1-skeleton',
  });
