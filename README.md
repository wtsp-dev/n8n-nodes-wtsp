# @wtsp/n8n-nodes-wtsp

An n8n community node for [wtsp.dev](https://wtsp.dev). Check whether phone numbers are on WhatsApp, read their public profiles and carriers, and search WhatsApp channels, inside your workflows. No WhatsApp account to link.

[Installation](#installation) · [Credentials](#credentials) · [Operations](#operations) · [Examples](#examples) · [Prices](#prices)

## Installation

Follow n8n's [community node installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) and enter `@wtsp/n8n-nodes-wtsp`.

## Credentials

1. Create a free account at [wtsp.dev](https://wtsp.dev/login) and add funds under [Billing](https://wtsp.dev/dashboard/billing).
2. Make an API key under [API keys](https://wtsp.dev/dashboard/keys). You can give it a monthly limit.
3. In n8n, create a **wtsp.dev API** credential and paste the key. n8n tests it by reading your balance, which is free.

## Operations

**Phone Number**

- **Check WhatsApp**: a yes or no.
- **Get Profile**: account type and about text and, for businesses, name, category, email, website, address and hours. Turn on **Include Photo and Username** for those too.
- **Get Carrier**: carrier, line type, country and time zones, even for numbers not on WhatsApp. Numbers with no carrier on record, US and Canadian ones among them, return an error and are free.

**Channel**

- **Search**: channels matching a word, best match first.
- **Get Many**: the trending, popular, new, featured or recommended channels of a country.
- **Get**: one channel's name, description, followers and green tick.
- **Get Posts**: the latest posts with media, polls and reactions.

**Get Profile**, **Get Carrier** and **Get Posts** return the most useful fields. Turn off **Simplify** to get everything, such as a business's address and opening hours.

The node also works as a tool for n8n's AI Agent, where **Output** lets you choose which fields the agent sees.

## Examples

**Mark new leads that are on WhatsApp**

1. Start with a trigger that brings in a lead, such as a form or a new CRM contact.
2. Add **wtsp.dev**, choose **Phone Number > Check WhatsApp** and map the lead's phone number, with its country code.
3. Add an **If** node on `{{ $json.hasWhatsApp }}` and send each branch where it belongs.

**Clean a list in Google Sheets**

1. Read the rows with the **Google Sheets** node.
2. Add **wtsp.dev > Check WhatsApp** on the phone column. In the node's settings, set **On Error** to **Continue**, so one mistyped number doesn't stop the list.
3. Write `hasWhatsApp` back to the sheet.

## Prices

Each answer costs a fraction of a cent, taken from your wtsp.dev balance. Mistyped numbers and lookups that get no answer are free. See [every price](https://wtsp.dev/pricing).

## Resources

- [wtsp.dev API reference](https://wtsp.dev/docs)
- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)

wtsp.dev is an independent service, not affiliated with or endorsed by WhatsApp or Meta.

## License

[MIT](LICENSE)
