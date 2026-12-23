---
title: "Services specifications: Transfer"
description: "Transfer section of the HUNT Cloud Services Specifications (HCC-DOC101)."
category: Services
outline: [2, 2]
head:
  - - link
    - rel: alternate
      type: text/markdown
      href: /administer-science/services/specifications/transfer.md
  - - link
    - rel: alternate
      type: application/pdf
      href: /administer-science/services/specifications/hunt-cloud-services-specifications-3-1.pdf
---

# Transfer

**This section defines the transfer services in HUNT Cloud: internal kistas, external kistas, and network openings.**

::: tip Version

This page is part of the agent friendly version of HUNT Cloud's [Services specifications](/administer-science/services/specifications). The current version is revision 3.1 from 2026-08-26. [Authoritative PDF version](/administer-science/services/specifications/hunt-cloud-services-specifications-3-1.pdf). [Markdown](/administer-science/services/specifications/transfer.md){download} version of this page.

:::

- [General terms](#general-terms)
- [External kistas](#external-kistas)
- [Internal kistas](#internal-kistas)
- [Network openings](#network-openings)

## General terms

The following terms apply to both internal and external kistas.

### Transfer type

The kista services deploy short-lived and hardened SFTP-servers dedicated for specified one-way transfers.

### Responsibilities

HUNT Cloud is responsible for the technical configuration and maintenance of physical and virtual networks, including access control, configuration, and maintenance of the transfer services. Data space leaders and lab leaders are responsible for approvals for transfers and network openings that they request. HUNT Cloud do -not- scan data uploaded to labs for malicious content or data corruption. The lab leader is therefore responsible for data integrity checks and/or checks for malicious contents for all transfers.

### Destruction

Both internal and external kistas are automatically destroyed after thirty (30) days without further notice unless other durations are explicitly agreed in writing. All data stored in the service will be irrevocably destroyed. It is therefore the lab leaders responsibility to ensure that only duplicate copies of data are uploaded to the service.

### Meter, cost and billing

The cost of internal and external kistas are listed in the *HUNT Cloud price list*. Transfer services consumption are billed quarterly.

## External kistas

The external kista service support labs with a compliant way to transport data in or out of labs in HUNT Cloud and to or from an external user located outside HUNT Cloud.

### Authorization

External kistas are ordered by lab leaders through the *HUNT Cloud external kista export order* and *HUNT Cloud external kista import order*. These agreements authorizes parties outside HUNT Cloud access to the service from pre-approved Internal addresses via public key authentication.

### Documentation

Security documentation for the external kista service aimed at external data parties is available on request.

### Requirements

Parties outside HUNT Cloud will need an organizational email, a computer connected to the Internet with a IP4 address, a network connection that allows communication over a TCP port specified by HUNT Cloud, and privileges on their local computer to install SFTP software for encrypted communication to access an external kista. Without these it will be impossible to access the service. Lab users access kistas from inside their lab.

## Internal kistas

The internal kista service support labs with a controlled way to transport data in or out of their lab and to or from other labs in HUNT Cloud.

### Authorization

Internal kistas are requested through the *HUNT Cloud internal kista transfer form*.
Lab leaders from the lab that make data available (uploader lab) can request kistas for transfers to other labs inside HUNT Cloud.

## Network openings

Lab leaders can request network openings for direct data transfers to external parties outside HUNT Cloud. These openings are intended for temporary or continuous transfers between individual labs such as lab instruments, collaborators, data archives etc.

### Authorization

Lab leaders can order specific network openings in addition to the default network openings (see below) for data transfers to external parties outside HUNT Cloud through the *HUNT Cloud network opening form*.

### Default network openings

Lab users are by default allowed to transfer data between their local machine and their lab. Such transfers are  protected in TLS-encrypted communication channels (VPN).
Lab users are by default allowed to initiate outbound traffic to the Internet from inside their lab over port 80 and 443 (http and https).
These network openings are open to allow lab users to download software and other Internet resources into their lab.
Other transfer channels are closed by the time of deployment.

### Network openings security

Existing openings can be restricted on the request of the data space leader and lab leaders.
HUNT Cloud reserves the right to reject transfer requests if justified in security evaluations.
Sizes of individual data transfer to and from lab environments and to and from individual lab users are preserved for monitoring and retrospective audit capabilities.
The default transfer openings do -not- protect against data exfiltration from lab users with malicious intentions.
Additional security measures can be tailored for labs with the need for such increased transfer control.

### Meter, cost and billing

The cost of network opening configurations are listed in the *HUNT Cloud price list*. Transfer services consumption are billed quarterly.

### Severity A

This is a situation with critical business impact for the client that require immediate attention, such as expected data loss or unauthorized data exfiltration. Initial response time less than 1 hour, 24x7 access. The client commit to continuous 24x7 cooperation every day with the support team until resolution, otherwise HUNT Cloud may at its discretion decrease the Severity to level B.

### Severity B

This is a situation with moderate business impact for the lab users, such as reduced service availability without the risk of data degradation or exfiltration. Initial response time less than 4 hours during business hours. The response level demands cooperation every day with the support team until resolution.

### Severity C

This is a situation with minimum business impact for the lab users. Initial response time less than 72 hours during business hours. The situation will be resolved based on best effort. Requests from labs on the BLUE subscription level will be prioritized.
