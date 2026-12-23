---
title: "Services specifications: Subscriptions"
description: "Subscriptions section of the HUNT Cloud Services Specifications (HCC-DOC101)."
category: Services
outline: 2
head:
  - - link
    - rel: alternate
      type: text/markdown
      href: /administer-science/services/specifications/subscriptions.md
  - - link
    - rel: alternate
      type: application/pdf
      href: /administer-science/services/specifications/hunt-cloud-services-specifications.pdf
---

This page is part of the agent friendly version of HUNT Cloud's [Services specifications](/administer-science/services/specifications/). The current version is revision 3.1 from 2026-08-26. [Authoritative PDF](/administer-science/services/specifications/hunt-cloud-services-specifications.pdf). [Markdown](/administer-science/services/specifications/subscriptions.md){download} version of this page.


# Subscriptions

**This section defines the subscription services in HUNT Cloud: data space and lab subscriptions.**

::: tip Current version

[HUNT Cloud Services Specifications](/administer-science/services/specifications/hunt-cloud-services-specifications.pdf) (PDF)

:::



## Data space

This is the subscription that establishes a management account (data space) in HUNT Cloud where individual labs and their attached services are managed, controlled and billed.
A data space subscription is required before lab subscriptions and individual services can be ordered.

### Subscription levels

The data space service is deployed in two subscription levels: EXPLORE and EVOLVE.
The EXPLORE subscription level is intended for lab management at department or division levels, and the EVOLVE subscription level is intended for lab management in research centers and larger research groups.
The subscription levels differ in service availability.

### Service availability

Both the EXPLORE and EVOLVE subscription level can hold unlimited number of labs, but differ in the number of labs individual lab leaders can lead:
Individual lab leaders can lead one (1) lab each on the EXPLORE subscription level and multiple labs each on the EVOLVE subscription level.

### Resource prioritization

All subscription levels utilizes the same resource pool of personnel and equipment. Resources are prioritized equally between the subscription levels.

### Reports

Quarterly statements detailing usage and cost for resources attached to the data space are to be made available to data space leaders.

### Risk assistance

Data space leaders and Data space compliance officers can request assistance from HUNT Cloud in risk assessments associated with their data space activities, such as identification of threats and identification of security and privacy controls.

### Audit results

The implementation status of security controls, including internal and external audit reports and appropriate supporting documentation, are to be made available to data space leaders and data space compliance officers on request throughout the subscription period.

### Destruction

Data space leaders may order termination of labs attached to their data space throughout the subscription period.
In such cases, data can be made available for a period up to ninety (90) days after HUNT Cloud receives the lab termination request.
This period is in place to ensure lab leaders sufficient time to safely migrate data out of their lab.
HUNT Cloud will delete all data in the lab as soon as reasonably practical after this period or when the migration is confirmed completed by the lab leader.
Lab resources will be metered until the data is confirmed migrated or the ninety (90) days period has ended.
Successful destruction will be confirmed in writing to the data space leader and the lab leader.

### Meter

The data space subscription is metered in YEARS (365 days). The meter starts on the date access keys are sent from HUNT Cloud to the lab leader for the first attached lab. The meter ends on the date HUNT Cloud receives a data space termination from the service center leader or the data controller for the data space. Attached resources are metered as described under Lab and Individual services below.

### Cost

The cost of the subscription levels are specified in the *HUNT Cloud price list*. The subscription levels can be changed throughout the data space duration. The cost for such an upgrade is calculated as the differences between the subscription levels for the full commitment period divided by the total number of days in the commitment period multiplied by the number of remaining days until the commitment period ends. The cost of attached resources are described under Lab and Individual services below.

### Billing

The data space is billed as a one (1) year or three (3) years subscription in the next quarter after the initial lab deployment. Refund is not applicable if the subscription gets terminated before the expiration of the subscription period.
Usage of additional services and resources that are attached to the data space will be combined into one or more invoices expected to be sent quarterly to the invoice addresses specified in the Services Agreement.

## Lab

This is the subscription that combines access to computation, storage and transport services in one digital laboratory (lab) attached to one data space.

### Deployment

By default, this service deploy the security framework, including one (1) virtual machine (entry machine) for access control, one (1) virtual machine (home machine) configured for computation as described under Compute, and three (3) storage volumes as described under Store. Additional compute and storage resources may be requested deployed by the lab leader or lab coordinator.

### Resources

Lab leaders request their initial allocation of compute and storage in writing prior to the lab deployment (see Compute and Store).
The minimum combined storage allocation for volumes attached to a home machine is one (1) terabyte.
Resource allocations in the lab can be adjusted up and down throughout the lab period by the lab leader or lab coordinator by written notifications to HUNT Cloud.

### Requirements

Lab users need the following to access a lab:
(1) a personal smartphone for key transfers;
(2) an organizational email for certificate transfers;
(3) a computer connected to the Internet for lab connectivity;
(4) a network connection that allows communication over UDP Port 1194 to and from HUNT Cloud; and
(5) privileges on the lab user's local computer to install VPN software and SSH software for encrypted communication to and from the lab.
Without these it will be impossible to access the lab.

### Responsibilities

The entry machine is deployed as a Software-as-a-Service. This means that HUNT Cloud holds the sole responsibility for this machine, including the system security configuration.
Responsibilities for additional resources are specified under each section.
Executable files or other data content that are uploaded to the lab by lab users are the sole responsibility of the lab leader as HUNT Cloud do -not- scan imported software or data for malicious content.

### Security and privacy controls

Labs are protected by more than one hundred third-party verified information security and privacy controls. This include key controls to ensure that; each lab user has unique credentials to ensure one person per login; each lab user uses two-step verification to log into their lab; access from the outside is only allowed in controlled encrypted tunnels; each lab is logically isolated from the network communication of other labs, and that all data are located in Norway. The full set of security and privacy controls are listed in *HUNT Cloud Information Security and Privacy Policies* that is available on HUNT Cloud's documentation web pages.

### User management

Lab leaders are responsible for the identification and  verification of individual lab users that need access to their lab (third-party verification). Lab leaders authorizes access to their lab users by forwarding a co-signed *HUNT Cloud user agreement* to HUNT Cloud for account activation. Lab leaders are responsible to notify HUNT Cloud about lab users that no longer need access for account de-activation. HUNT Cloud reserves the right to de-activate accounts that have not been accessed for 180 days. HUNT Cloud will re-activate such accounts on written notification from lab leaders.

### Awareness

Lab leaders are responsible to inform individual lab users of their information security and privacy responsibilities to ensure that they are aware: of relevant laws that deal with information security, privacy and confidentiality for their processing; that they shall safeguard system secrets from disclosure; that they shall report security or privacy concerns immediately to the lab leader and/or HUNT Cloud and/or their institutional managers and/or if they feel pressured to use the data to which they obtain access in a way that may violate requirements set forth in the *HUNT Cloud user agreement*.

### Incidents

If lab users or HUNT Cloud employees become aware of a security incident that may compromise the security or privacy of the data in a lab, the aware party shall promptly notify the other party and take reasonable steps to minimize harm and secure data. HUNT Cloud shall document such security incidents in writing.

### Event logs

It is HUNT Cloud's responsibility to ensure that security event information, including system access and network activity, are preserved for monitoring and retrospective audit capabilities. Individual logs are preserved in accordance with their collection purpose, and will be stored up to a maximum of six (6) years after their capture to allow for retrospective audit capabilities.

### Risk assistance

Lab leaders can request assistance from HUNT Cloud in risk assessments associated with their lab activities, such as identification of threats and identification of security and privacy controls.

### Audit results

The implementation status of security controls, including internal and external audit reports and appropriate supporting documentation, are to be made available to lab leaders on request throughout the subscription period.

### Destruction

Lab leaders may request termination of their labs throughout the lab subscription period.
HUNT Cloud will delete all data in the lab as soon as reasonably practical after HUNT Cloud receives the lab termination request.
Successful destruction will be confirmed in writing to the data space leader and the lab leader.

### Meter

Lab subscriptions are metered in YEARS (365 days). The meter for individual labs starts on the date access keys are sent from HUNT Cloud to the lab leader. The meter ends on the date HUNT Cloud receives a lab termination request from the lab leader. Attached resources are metered as described under the individual services below.

### Cost

The cost for a lab subscription is specified in the *HUNT Cloud price list*.
Access to the three (3) year commitment cost requires a running three (3) year data space subscription.
Lab subscriptions may be attached to data space subscriptions than ends sooner than the one (1) year or three (3) years commitment period.
The cost for such attachments is calculated as the total cost for the lab subscription divided by the total number of days in the subscription period multiplied by the number of days remaining until the data space subscription ends.
The cost for attached resources are described under the individual services below.
A quarterly statement detailing usage and cost for the attached resources are to be made available to the data space leader and lab leader.

### Billing

Individual lab are billed as one (1) year or three (3) years subscriptions in the next quarter. Refund is not applicable if subscriptions gets terminated before the expiration of the subscription period.
