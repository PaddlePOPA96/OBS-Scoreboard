const Pusher = require("pusher");

exports.handler = async (event) => {
  const body = JSON.parse(event.body);

  const pusher = new Pusher({
    appId: body.app_id,
    key: body.key,
    secret: body.secret,
    cluster: body.cluster,
    useTLS: true
  });

  await pusher.trigger(body.channel, body.event, body.data);

  return {
    statusCode: 200,
    body: JSON.stringify({ status: "ok" })
  };
};
