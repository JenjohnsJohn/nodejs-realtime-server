# nodejs-realtime-server

Stream a bounded sequence of progress updates with Server-Sent Events.

## Run and test

Use a clean checkout. CI runs the same commands.

```sh
node --test
```

## Example

Run `node --input-type=module -e "import {server} from './index.mjs'; server().listen(8080, '127.0.0.1')"` then use `curl -N http://127.0.0.1:8080/events`. Send Last-Event-ID 2 to resume with event 3.

## Limitations

Finite three-event demonstration. Event IDs reset with each sequence. A durable feed needs persisted offsets, access control and backpressure handling.

[Contribute](CONTRIBUTING.md) · [Security](SECURITY.md) · [MIT](LICENSE)
