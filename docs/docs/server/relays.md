# Relays

Relays act as intermediary servers that facilitate communication between different instances, enabling the user on SoloSocius to share and receive public content without requiring actor following relationships.

## Adding a relay

To add a new relay, head over to Settings page and click on "Server Management". There you can provide the relay's inbox URL and a name to identify it. Once added, the relay will be able to receive public content from your instance and share it with other instances.

<!-- prettier-ignore-start -->
!!! note "Note"
    SoloSocius uses Mastodon relay protocol so make sure you are providing the correct inbox URL for the relay and **NOT** the actor URL for the relay. An example of a relay inbox URL is `https://relay.example.com/inbox`
<!-- prettier-ignore-end -->

![](/assets/relays/relay_page.png)

When you add a relay, it will be in pending state until the relay accepts your request. You can check the status of your relay in the "Server Management" page. Once accepted, it will be shown as "Subscribed" in the relay list and you will be able to receive public content from that relay.

<img src="/assets/relays/relay_added.png" alt="Relay accepted" width="60%"/>

## Unsubscribing and re-subscribing from a relay

From the relay list, you can unsubscribe from a relay by clicking on the "Unsubscribe" button. This will remove the relay from your list and you will no longer receive public content from that relay and your posts wont be shared with that relay. You can always re-subscribe to the relay later if you wish to receive content from it again.

<img src="/assets/relays/unsubscribed.png" alt="Relay accepted" width="60%"/>

Click on the "Resubscribe" button to re-subscribe to the relay. This will send a request to the relay and once accepted, you will be able to receive public content from that relay again.

## Removing a relay

To remove a relay, click on the "Remove" button next to the relay in the relay list. This will remove the relay from your list and you will no longer receive public content from that relay and your posts wont be shared with that relay. You can always add the relay again later if you wish to receive content from it again.
