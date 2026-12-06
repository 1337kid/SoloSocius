# Setting up Tailscale

This optional guide will walk you through the steps to expose your SoloSocius instance to the internet using Tailscale and docker compose.

You need to install Tailscale on your server. You can find the installation instructions for your operating system on the [Tailscale website](https://tailscale.com/docs/install).

## Update docker-compose.yml

You need to change https port in Caddy service from 443 to 4443 (or some available port) in your docker-compose.yml file. This is because Tailscale will be using port 443 for its own purposes.

```yaml
caddy:
    ....
    ....
  ports:
    - "80:80"
    - "4443:443" # Change the host port from 443 to 4443
    ....
    ....
```

## Update Caddyfile

You need to add localhost as well as your Tailscale domain to the Caddyfile. This is because Caddy will be serving your SoloSocius instance on both localhost and your Tailscale domain.

```caddyfile
yourdomain.tailnet.ts.net, localhost { # add localhost and your Tailscale domain here
    @wants_activity {
        header Accept *application/activity+json*
    }

    handle @wants_activity {
        reverse_proxy app:4000
    }

    ...
    ... ommitted for brevity ...
    ...

    handle {
        reverse_proxy app:3000
    }
}
```

## Tailscale Funnel

To expose your SoloSocius instace to the internet, run the below commands.

```bash
docker compose up -d
tailscale funnel --bg --https=443 https+insecure://localhost:4443
```

If you haven't enables tailscale funnel yet, you will be prompted to enable it. You can also enable it from the Tailscale admin console.

More information about Tailscale funnel can be found in the [Tailscale Funnel documentation](https://tailscale.com/docs/reference/tailscale-cli/funnel).

You can now access your SoloSocius instance from the internet using your Tailscale domain. `https://yourdomain.tailnet.ts.net`
