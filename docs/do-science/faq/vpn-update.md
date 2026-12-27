---
title: VPN update
category: Frequently asked questions
permalink: /do-science/faq/vpn-update
outline: 1
description: This page lists frequently asked questions related to the 2026 VPN update.
---

# FAQ on the VPN update

**This page lists frequently asked questions related to the VPN update in October 2026.**

[[toc]]

::: tip Need help or got questions?

The fastest way to get help today (Wednesday) is to contact us in your Slack lab channel. We will also monitor our general [contact us](/contact) closely.

:::

::: warning Link to the VPN update guide

[Click here](/do-science/guides/access-guides/reset-vpn) to start with your VPN certificate reset.

:::

::: plain

See our [do science FAQ](/do-science/faq/) for other FAQ topics.

:::

## General

### Why do I need to update my HUNT Cloud VPN?

Our current services have reached a new milestone: 10 years!

While this is an achievement, it also means that our original VPN root certificate is reaching the end of its 10-year life-time. We therefore need to replace it and issue new VPN user certificates for all lab users.

Once the new root certificate is activated, all lab users will need to install their new user certificates in order to connect to the VPN and their lab.

### When is the update planned?

We plan to send you a new HUNT Cloud VPN configuration on Wednesday 7th October 2026:

**9 AM CET 2026-10-07**

We start to ship new VPN certificates and configuration information to all lab users. You will breifly lose your connection as we test the new root certificate.

**9.30 - 10.00 AM CET**

We will start the VPN service with the new root certificate once most users have received their new certificates. This is expected to take place between 9.30 and 10 AM. All lab users will lose access.

After the restart, you will need to install the new VPN certificate your received to connect to your lab.


### I am away on Wednesday. Can I do the update later?

Yes, you don't need to do the update when you are back. You can wait until you need access, but you won’t be able to access your lab until you’ve completed the update. Please note that the credentials we sent you are valid for 10 days, so if you wait longer to update, you’ll need to request a new set.


### Will my current VPN be inactive immediately after the restart?

Yes, there is no delay. The moment we start accepting new VPN configurations all the old ones become inactive.



## Email notifications

### The link in my email doesn't work. Now what?

Worry not. The correct link is:

[https://docs.hdc.ntnu.no/do-science/guides/access-guides/reset-vpn](/do-science/guides/access-guides/reset-vpn
)

Some of you received an incorrect lab access link in the email with your New VPN certifificate sent Wednesday morning (the link said "None&filter=vpn_reset"). We plan to send the correct link in a new email when we reset the root certificate.


## Receiving the new VPN configuration

### How will I get my configurations?

We will send your new VPN certificate over your organizational email, and the passwords for for the 7z file and the VPN password over the Signal mobile app.

### How should I set my Signal privacy settings?

You will receive passwords over the Signal mobile app. You will need to find your phone number in Signal to be able to ship you credentials. You can allow us to find your number by adding the following changes to your Signal Settings:

![signal-phone-number](./images/signal-phone-number.png)


## Installing the new VPN configruation

### I connect from two machines. Do I need to upgrade on both? 

Yes. Upgrade the VPN certificate on each machine you use to connect to your lab, following the same guide.


