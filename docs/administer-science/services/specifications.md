---
title: Specifications
category: Services
outline: 2
permalink: /administer-science/services/specifications
description: Full text of the HUNT Cloud Services Specifications (HCC-DOC101) revision 3.1 with archive and changes.
head:
  - - link
    - rel: alternate
      type: text/markdown
      href: /administer-science/services/specifications.md
  - - link
    - rel: alternate
      type: application/pdf
      href: https://assets.hdc.ntnu.no/assets/services/hunt-cloud-services-specifications-3-1.pdf
---

# Services specifications

**This page lists the services specification for our cloud services. The services specification is incorporated as an appendix to the cloud services agreement. Services are prices in accordance with our [price list](/administer-science/prices/pricelist).**

[[toc]]

## Current

::: tip CURRENT SERVICES SPECIFICATION

[HUNT Cloud Services Specifications](https://assets.hdc.ntnu.no/assets/services/hunt-cloud-services-specifications-3-1.pdf) (v3.1, PDF)

:::


## Updates

The services specifications will be updated from time to time.

**Major updates**. Major updates affect services. Major updates are specified by increasing numbers (v1, v2, v3, etc.). These become effective ninety days after they are announcement to service centers and data spaces on email. The new version is immediately effective for new service centers.

**Minor updates**. Minor updates do -not- affect services. Minor updates are specified by increasing decimals (v2.1, v2.2, v2.3, etc). Minor updates follow the effective date of major updates and take precedence of previous versions when they are published on this page.

## Archive

| **Version** | **Announced** | **Effective** |
| - | - | - |
| [HUNT Cloud Services Specification v3.1](https://assets.hdc.ntnu.no/assets/services/hunt-cloud-services-specifications-3-1.pdf) (PDF) | 2026-08-26 | 2026-08-26 |
| [HUNT Cloud Services Specification v3.0](https://assets.hdc.ntnu.no/assets/services/hunt-cloud-services-specifications-3-0.pdf) (PDF) | 2025-07-01 | 2025-10-01 |
| [HUNT Cloud Services Specification v2.11](https://assets.hdc.ntnu.no/assets/services/hunt-cloud-services-specifications-2-11.pdf) (PDF) | 2023-12-08 | 2023-12-08 |
| [HUNT Cloud Services Specification v2.10](https://assets.hdc.ntnu.no/assets/services/hunt-cloud-services-specifications-2-10.pdf) (PDF) | 2023-10-05 | 2023-10-05 |
| [HUNT Cloud Services Specification v2.9](https://assets.hdc.ntnu.no/assets/services/hunt-cloud-services-specifications-2-9.pdf) (PDF) | 2023-08-07 | 2023-08-07 |
| [HUNT Cloud Services Specification v2.8](https://assets.hdc.ntnu.no/assets/services/hunt-cloud-services-specifications-2-8.pdf) (PDF) | 2022-02-20 | 2022-02-20 |
| [HUNT Cloud Services Specification v2.7](https://assets.hdc.ntnu.no/assets/services/hunt-cloud-services-specifications-2-7.pdf) (PDF) | 2021-12-08 | 2021-12-08 |
| [HUNT Cloud Services Specification v2.6](https://assets.hdc.ntnu.no/assets/services/hunt-cloud-services-specifications-2-6.pdf) (PDF) | 2021-09-03 | 2021-10-01 |
| [HUNT Cloud Services Specification v2.5](https://assets.hdc.ntnu.no/assets/services/hunt-cloud-services-specifications-2-5.pdf) (PDF) | 2021-07-01 | 2021-10-01 |

## Changes

See document information in PDF file for document changes.

#### HUNT Cloud Services Specification v3.1 (minor)

Announced: 2026-08-26.

* Tape service updated with ARCHIVE and BACKUP.

#### HUNT Cloud Services Specification v3.0 (MAJOR)

Announced: 2025-07-01.

This is the first major services specification change since 2021. The changes includes updates to our subscription services, compute services and storage services.

The changes may be read with the accompanying adjustment of the [HUNT Cloud pricelist v5.0](/administer-science/prices/pricelist#hunt-cloud-price-list-v5-0-major) (MAJOR).

[Contact us](/contact) for questions related to the services changes or price adjustements.

List of individual changes:

*Data space subscriptions*

* EXPLORE and EVOLVE are introduced as new data space subscription levels to improve lab portfolio management under a data space.
* EXPLORE is aimed at departments and division with the intention that scientists quickly can establish their own lab.
* EVOLVE is aimed at scientific groups where lab leaders can control more than one lab.
* Cost is removed from the subscription layers to allow for improved movement between subscriptions.
* The previous subscription levels WHITE, ORANGE and BLUE are removed.

::: tip For clarification
Data spaces on the BLUE subscription can keep their BLUE services for their full 12 months subscription period if they prefer these over the new services.
:::

*Lab subscription*

* The service description for Lab and Secure combined under Lab.

*Compute*

* General terms for all compute services are added.
* Services descriptions are split into "Home machine", "IAAS machine" and "GPU accelerators" and text is updated.
* SPOT machines are introduces as the new cost-effective machine alternative (50% of regular machines).
* SPOT machines aims to utilize surplus system capacity and is restricted to 30 days duration per deployment.
* GPUs is simpified to per day ON-DEMAND meter.
* IAAS machines can now be paused (shelved) to save cost for idle machines. These can quickly be reactivated.
* IAAS shelving stops the compute cost for as long as the machine is shelved. Note that storage cost attached to shelved machines is still metered.

*Storage*

* Section is renamed from Store to Storage.
* The default storage is renamed "Regular storage".
* Speed-optimized storage is introduced (NVMe) under the same volume discount as regular storage.
* Tape storage is specified in the text, and allows for the possibility to preserve all lab volumes in addition to selected files.

*Transfer*

* Specification text is split in internal kista, external kista and network openings sections.



#### HUNT Cloud Services Specification v2.11 (minor)

* Minor clarification under Compute responsibilities.

#### HUNT Cloud Services Specification v2.10 (minor)

* Document identified included (hcc-doc101).

#### HUNT Cloud Services Specification v2.9 (minor)

* "Security controls" updated to "Security and privacy controls".

#### HUNT Cloud Services Specification v2.8 (minor)

* Format updates.

#### HUNT Cloud Services Specification v2.7 (minor)

* Prepayment changed to next quarter billing.

#### HUNT Cloud Services Specification v2.6 (minor)

* Billing account updated to Invoice profile.

#### HUNT Cloud Services Specification v2.5 (minor)

* First version under the new services model.

---

## Full specifications text

The text below is the complete HUNT Cloud Services Specifications (HCC-DOC101) revision 3.1.

# CONTEXT

This document, *HUNT Cloud Services Specifications*, is part of the Services Agreement.
In short, HUNT Cloud provides services to manage digital processing environments where users attach storage, computation and transfer services within a compliance framework.

## Summary

SERVICES CENTER is the overarching account where on organization manages one to many data spaces and labs in HUNT Cloud. The services center is established in the Services Agreement. The services center regulates contractual aspects for all attached data spaces and labs, including how services are metered, priced and billed. The services center leader authorizes data space orders.

DATA SPACE is the service where one data space leader manages one to many labs in HUNT Cloud. One data space is established by attaching a *HUNT Cloud Data Space Order* to the Services Agreement. The data space regulates services availability for attached labs. The data space leader authorizes lab orders.

LAB is the service that establishes one digital laboratory in HUNT Cloud where individual users can access services for storage, computation and transfers. One lab is established by attaching a *HUNT Cloud Lab Order* to one data space under the Services Agreement. The lab leader authorizes user access by attaching *HUNT Cloud User Agreements* to their lab and adjust resources in HUNT Cloud's *Service desk*.

## Roles

The role DATA SPACE LEADER and DATA SPACE COORDINATOR are used for cloud services customers listed as data space leader and compliance coordinator in *HUNT Cloud Data Space Orders* attached to the Services Agreement.

The roles LAB LEADER and LAB COORDINATOR are used for cloud services customers listed as lab leader and lab coordinator in *HUNT Cloud Lab Orders* attached to one data spaces under this Services Agreement.
The role LAB USER is used for cloud services customers listed as lab user in *HUNT Cloud User Agreements* attached to one lab under this Services Agreement.

# SUBSCRIPTIONS

## Data space

This is the subscription that establishes a management account (data space) in HUNT Cloud where individual labs and their attached services are managed, controlled and billed.
A data space subscription is required before lab subscriptions and individual services can be ordered.

### Subscription levels.

The data space service is deployed in two subscription levels: EXPLORE and EVOLVE.
The EXPLORE subscription level is intended for lab management at department or division levels, and the EVOLVE subscription level is intended for lab management in research centers and larger research groups.
The subscription levels differ in service availability.

### Service availability.

Both the EXPLORE and EVOLVE subscription level can hold unlimited number of labs, but differ in the number of labs individual lab leaders can lead:
Individual lab leaders can lead one (1) lab each on the EXPLORE subscription level and multiple labs each on the EVOLVE subscription level.

### Resource prioritization.

All subscription levels utilizes the same resource pool of personnel and equipment. Resources are prioritized equally between the subscription levels.

### Reports.

Quarterly statements detailing usage and cost for resources attached to the data space are to be made available to data space leaders.

### Risk assistance.

Data space leaders and Data space compliance officers can request assistance from HUNT Cloud in risk assessments associated with their data space activities, such as identification of threats and identification of security and privacy controls.

### Audit results.

The implementation status of security controls, including internal and external audit reports and appropriate supporting documentation, are to be made available to data space leaders and data space compliance officers on request throughout the subscription period.

### Destruction.

Data space leaders may order termination of labs attached to their data space throughout the subscription period.
In such cases, data can be made available for a period up to ninety (90) days after HUNT Cloud receives the lab termination request.
This period is in place to ensure lab leaders sufficient time to safely migrate data out of their lab.
HUNT Cloud will delete all data in the lab as soon as reasonably practical after this period or when the migration is confirmed completed by the lab leader.
Lab resources will be metered until the data is confirmed migrated or the ninety (90) days period has ended.
Successful destruction will be confirmed in writing to the data space leader and the lab leader.

### Meter.

The data space subscription is metered in YEARS (365 days). The meter starts on the date access keys are sent from HUNT Cloud to the lab leader for the first attached lab. The meter ends on the date HUNT Cloud receives a data space termination from the service center leader or the data controller for the data space. Attached resources are metered as described under Lab and Individual services below.

### Cost.

The cost of the subscription levels are specified in the *HUNT Cloud price list*. The subscription levels can be changed throughout the data space duration. The cost for such an upgrade is calculated as the differences between the subscription levels for the full commitment period divided by the total number of days in the commitment period multiplied by the number of remaining days until the commitment period ends. The cost of attached resources are described under Lab and Individual services below.

### Billing.

The data space is billed as a one (1) year or three (3) years subscription in the next quarter after the initial lab deployment. Refund is not applicable if the subscription gets terminated before the expiration of the subscription period.
Usage of additional services and resources that are attached to the data space will be combined into one or more invoices expected to be sent quarterly to the invoice addresses specified in the Services Agreement.

## Lab

This is the subscription that combines access to computation, storage and transport services in one digital laboratory (lab) attached to one data space.

### Deployment.

By default, this service deploy the security framework, including one (1) virtual machine (entry machine) for access control, one (1) virtual machine (home machine) configured for computation as described under Compute, and three (3) storage volumes as described under Store. Additional compute and storage resources may be requested deployed by the lab leader or lab coordinator.

### Resources.

Lab leaders request their initial allocation of compute and storage in writing prior to the lab deployment (see Compute and Store).
The minimum combined storage allocation for volumes attached to a home machine is one (1) terabyte.
Resource allocations in the lab can be adjusted up and down throughout the lab period by the lab leader or lab coordinator by written notifications to HUNT Cloud.

### Requirements.

Lab users need the following to access a lab:
(1) a personal smartphone for key transfers;
(2) an organizational email for certificate transfers;
(3) a computer connected to the Internet for lab connectivity;
(4) a network connection that allows communication over UDP Port 1194 to and from HUNT Cloud; and
(5) privileges on the lab user's local computer to install VPN software and SSH software for encrypted communication to and from the lab.
Without these it will be impossible to access the lab.

### Responsibilities.

The entry machine is deployed as a Software-as-a-Service. This means that HUNT Cloud holds the sole responsibility for this machine, including the system security configuration.
Responsibilities for additional resources are specified under each section.
Executable files or other data content that are uploaded to the lab by lab users are the sole responsibility of the lab leader as HUNT Cloud do -not- scan imported software or data for malicious content.

### Security and privacy controls.

Labs are protected by more than one hundred third-party verified information security and privacy controls. This include key controls to ensure that; each lab user has unique credentials to ensure one person per login; each lab user uses two-step verification to log into their lab; access from the outside is only allowed in controlled encrypted tunnels; each lab is logically isolated from the network communication of other labs, and that all data are located in Norway. The full set of security and privacy controls are listed in *HUNT Cloud Information Security and Privacy Policies* that is available on HUNT Cloud's documentation web pages.

### User management.

Lab leaders are responsible for the identification and  verification of individual lab users that need access to their lab (third-party verification). Lab leaders authorizes access to their lab users by forwarding a co-signed *HUNT Cloud user agreement* to HUNT Cloud for account activation. Lab leaders are responsible to notify HUNT Cloud about lab users that no longer need access for account de-activation. HUNT Cloud reserves the right to de-activate accounts that have not been accessed for 180 days. HUNT Cloud will re-activate such accounts on written notification from lab leaders.

### Awareness.

Lab leaders are responsible to inform individual lab users of their information security and privacy responsibilities to ensure that they are aware: of relevant laws that deal with information security, privacy and confidentiality for their processing; that they shall safeguard system secrets from disclosure; that they shall report security or privacy concerns immediately to the lab leader and/or HUNT Cloud and/or their institutional managers and/or if they feel pressured to use the data to which they obtain access in a way that may violate requirements set forth in the *HUNT Cloud user agreement*.

### Incidents.

If lab users or HUNT Cloud employees become aware of a security incident that may compromise the security or privacy of the data in a lab, the aware party shall promptly notify the other party and take reasonable steps to minimize harm and secure data. HUNT Cloud shall document such security incidents in writing.

### Event logs.

It is HUNT Cloud's responsibility to ensure that security event information, including system access and network activity, are preserved for monitoring and retrospective audit capabilities. Individual logs are preserved in accordance with their collection purpose, and will be stored up to a maximum of six (6) years after their capture to allow for retrospective audit capabilities.

### Risk assistance.

Lab leaders can request assistance from HUNT Cloud in risk assessments associated with their lab activities, such as identification of threats and identification of security and privacy controls.

### Audit results.

The implementation status of security controls, including internal and external audit reports and appropriate supporting documentation, are to be made available to lab leaders on request throughout the subscription period.

### Destruction.

Lab leaders may request termination of their labs throughout the lab subscription period.
HUNT Cloud will delete all data in the lab as soon as reasonably practical after HUNT Cloud receives the lab termination request.
Successful destruction will be confirmed in writing to the data space leader and the lab leader.

### Meter.

Lab subscriptions are metered in YEARS (365 days). The meter for individual labs starts on the date access keys are sent from HUNT Cloud to the lab leader. The meter ends on the date HUNT Cloud receives a lab termination request from the lab leader. Attached resources are metered as described under the individual services below.

### Cost.

The cost for a lab subscription is specified in the *HUNT Cloud price list*.
Access to the three (3) year commitment cost requires a running three (3) year data space subscription.
Lab subscriptions may be attached to data space subscriptions than ends sooner than the one (1) year or three (3) years commitment period.
The cost for such attachments is calculated as the total cost for the lab subscription divided by the total number of days in the subscription period multiplied by the number of days remaining until the data space subscription ends.
The cost for attached resources are described under the individual services below.
A quarterly statement detailing usage and cost for the attached resources are to be made available to the data space leader and lab leader.

### Billing.

Individual lab are billed as one (1) year or three (3) years subscriptions in the next quarter. Refund is not applicable if subscriptions gets terminated before the expiration of the subscription period.

# COMPUTE

## General terms

The following terms apply to all compute services.

### Restore.

Default restore functionality for machine configurations (snapshots) are deployed by default. Snapshots are taken every ten (10) days and preserved for twenty (20) days.

### Software.

Lab users may download, install and manage their own software to machines in their labs under a *bring-your-own-software* and *bring-your-own-software-license* model. Restriction to this service may be applied by lab leaders to accommodate specific security requirements.

### Resource definitions.

One virtual computational thread (vCPU) is equivalent to one thread of a processor with hyper threading enabled. All machine types are deployed with one (1) terabyte of block storage as described under Store unless otherwise is specified by the lab leader. HUNT Cloud reserve the right to overcommit allocated computational resources on physical host machines which may cause variation in computational time depending on other activities on the same host machine.

## Home machine

This is a virtual machine that is deployed by default in all labs. Home machies come pre-configured with software for standard data analysis, including HUNT Cloud Workbench.

### Machine types.

Home machines are deployed with the default.c1 machine type that holds two (2) computational threads and eight gigabyte of memory (vRAM). Lab leaders and lab coordinators can request upgrades to other machine types as specified in the *HUNT Cloud price list* throughout the lab subscription period. GPU accelerators can -not- be attached to home machines.

### Deployment levels.

Home machines are deployed with the COMMITMENT deployment level as specified in the *HUNT Cloud price list* for the entire Lab subscription period. The minimum deployment length is one (1) year.

### Responsibilities.

The home machine and attached storage is deployed as a Platform-as-a-Service. This means that HUNT Cloud holds the responsibility for the machine configuration, user management and technical storage deployments, while the lab leader holds the responsibility for data management, software management and machine restarts.

### Destruction.

Home machines are destroyed as part of the Lab termination as describe under Lab. Machine configurations, software and data that are stored on the machine will be irrevocably destroyed.

### Meter.

Usage is metered in YEARS (365 days). Individual machine meters starts on the date of individual machine deployments and ends on the date HUNT Cloud receives an termination request for the lab.

### Cost.

The cost of individual machine types is specified in the *HUNT Cloud price list*.
Access to the three (3) year COMMITMENT machine type cost requires a running three (3) year data space subscription.
COMMITMENT machines may be upgraded throughout the lab duration.
The cost for such an upgrade is calculated as the differences between the new and original machine for the full commitment period divided by the total number of days in the commitment period multiplied by the number of remaining days until the commitment period ends.

### Billing.

Home machines are billed quarterly upon renewal. Refund is not applicable if home machines gets terminated before the expiration of the subscription period.

## IAAS machines

This the service where lab leaders or lab coordinators can deploy one or more additional virtual machines to their lab, including highly affordable SPOT machine types intended for time-limited analysis.

### Machine types.

Available machine types with various allocations of computational resources are specified in the *HUNT Cloud price list*. Lab leaders and lab coordinators can request changes in machine types throughout the machine deployment period. GPU accelerators can be attached to IAAS machines.

### Deployment levels.

Lab leaders can request the following deployment levels for IAAS machines as long as the requested resources are available:

- ON-DEMAND machines that provides reliable access to resources. ON-DEMAND machines are deployed for a minimum of thirty (30) days.
- SPOT machine that provide cost-reduced resources for time-limited analysis. SPOT machines are deployed for a maximum of thirty (30) days at a time.

### Responsibilities.

Additional IAAS machines are deployed as Infrastructure-as-a-Service. HUNT Cloud is responsible for the deployment of these machines with a clean operating system, one (1) default user with administrative privileges, and the deployment of the restore functionality for the system configuration as described under general terms above. Lab users are responsible for all other aspect of these machines, including configuration management, user management, software management, machine restarts and data management.

### Resource prioritization.

The deployment levels utilizes the same resource pool. Therefore, we do reserve the right to prioritize computational resources in the following order if computational resources are in demand: SPOT machines will be terminated if ON-DEMAND machines or COMMITMENT machines are in need of resources.

### Shelving.

Lab leaders and lab coordinators can order a temporary pause (deactivation) of IAAS machines in their lab for cost optimization (shelving). Shelved machines can be reactivated when needed. Shelved machine types are not metered, although note that storage volumes attached to shelved machines are metered throughout the shelving period.

### Destruction.

Lab leaders and lab coordinators can order destruction of IAAS machines.
SPOT machines will automatically be destroyed after thirty (30) days without further notice if no termination order is received sooner.
Machine configurations, software and data store on terminated machines will be irrevocably destroyed.

### Meter.

Usage is metered in days. Individual machine meters starts on the date of individual machine deployments and ends on the date HUNT Cloud receives an termination request for individual machines from the lab leader or when individual machines are terminated by HUNT Cloud. All meters ends on the date HUNT Cloud receives a termination of the Lab, Data space or Services Agreement.

### Cost.

The cost of individual machine types for each deployment category is specified in the *HUNT Cloud price list*.

### Billing.

Consumption are billed quarterly.

## GPU accelerators

This is the service where graphics processing units (GPUs) are attached to IAAS machines in labs for accelerated computing.

### Deployment.

Available GPU types are specified in the *HUNT Cloud price list*. GPUs are deployment on a ON-DEMAND deployment level. GPUs requires an accompanying IAAS machines for attachment. One to many GPUs can be attached to the same machine depeding on GPU type and availability. Attached GPU types can -not- be changed during the IAAS machine duration.

### Responsibilities.

HUNT Cloud is responsible to attachment ordered GPUs to an accompanying IAAS machine via passthrough technology and make these accessible for lab users via a default configuration of drivers and toolkits. Lab users are responsible for all other aspect of the GPU use, including installations of alternative drivers or software, and installation of analytical models.

### Resource prioritization.

GPU type availability may vary over time. Time of reservation is used for prioritization between labs if resources are in demand.

### Destruction.

GPU types are terminated together with its accompanying IAAS machine (see above).

### Meter.

Usage is metered in days. Individual GPU meters starts on the date of the accompanying IAAS machine deployment and ends on the date HUNT Cloud receives an termination request for the machine.

### Cost.

The cost of individual GPU types for each deployment category is specified in the *HUNT Cloud price list*.

### Billing.

Consumption are billed quarterly.

# STORAGE

## General terms

The following terms apply to both regular storage and NVMe storage.

### Responsibilities.

HUNT Cloud is responsible for the technical configuration and maintenance of the storage system, volume deployments, and restore functionality on archive and work volumes on home machines.
Lab leaders are responsible for data uploads, data management, data integrity checks, and to migrate data off lab machines prior to machine destructions.
Lab leaders are responsible for accidental deletions and accidental overwrites of data caused by lab users.
HUNT Cloud accepts no liability for damage to data preserved in labs as the data space leader and lab leaders have the responsibility to store at least one copy of data under their control outside HUNT Cloud.
HUNT Cloud offer guidance on data integrity planning to data space leaders and lab leaders.

### Destruction.

All volumes that are attached to an individual lab machine, including data stored on these volumes, will be irrevocably deleted when the machine is destroyed (see Compute and Labs).
Lab leaders or lab coordinators can request termination of individual volumes throughout the lab duration.

### Terabyte definition.

For clarification, one (1) terabyte of claimed storage is defined as 2^40 bytes. Please note that computers allocate storage in base 2 mathematics (2^40 bytes = 1,099,511,627,776 bytes) and report the allocation attached to machines in base 10 mathematics (10^12 bytes = 1,000,000,000,000 bytes). The discrepancy between the two systems cause volume allocations to be observed in the machines as a lower number than the terabytes claimed. To illustrate, an allocation of one (1) terabyte storage will be reported, and have an operational capacity, of 0.91 terabytes when attached to a machine (10^12 bytes / 2^40 bytes = 0.91 terabytes).

### Meter.

Usage is metered by the total number of terabytes that are attached to one Data space across all labs per day for ON-DEMAND storage and in YEARS (365 days) for COMMITMENT storage.
The total number of terabytes is defined as allocated storage across all labs attached to one data space, including COMMITMENT storage. Storage provided under a pilot period or free quota is -not- included in the calculation.
Meters starts on the date individual volumes are allocated to machine deployments and ends on the date HUNT Cloud receives a termination request for individual volumes, individual machines or individual labs.
All meters ends on the date HUNT Cloud receives a termination of the Data space or Services Agreement.

### Cost.

The cost per terabyte is specified in the *HUNT Cloud price list*.
The total cost is calculated by multiplying the number of terabytes in each storage tier with the terabyte price for this tier after subtracting terabytes for COMMITMENT storage. To illustrate, a total allocation of 25 terabytes where 10 terabytes is COMMITMENT storage will be defined as 15 terabytes multiplied by the price for the "Next 90 TB" tier.
COMMITMENT storage may be upgraded throughout the lab duration. The cost for such an upgrade is calculated as the differences between the new and original terabyte commitment for the full commitment period divided by the total number of days in the commitment period multiplied by the number of remaining days until the commitment period ends.
Access to the three (3) year COMMITMENT storage cost requires a running three (3) year data space subscription.
A quarterly statement detailing usage and cost are to be made available to the data space leader and lab leaders.

### Billing.

Consumption of ON-DEMAND storage is billed quarterly. COMMITMENT storage is billed as one (1) year or three (3) years subscriptions in the next quarter. Upgrade of COMMITMENT storage are billed in the next quarter. Refund is not applicable if COMMITMENT storage gets terminated before the expiration of the subscription period.

## Regular storage

This is the service that deploy regular storage resources to virtual machines in labs.

### Storage type.

Storage resources are made available as block storage that are attached to compute machines as virtual storage volumes (virtual hard drives). The regular storage type utilizes physical hard drives as its underlying storage medium.

### VOLUME TYPES.

Home machines are by default deployed with one (1) volume type of regular storage that is private to the lab users (home volume) with a fixed 100 GB total size per lab, and three (3) volume types of regular storage with flexible sizing that are shared among all lab users in one lab:

- WORK volume intended for day-to-day activities. Restore is activated by deployment.
- ARCHIVE volume intended for long term data archiving. Restore is activated by deployment.
- SCRATCH volume intended for temporary files. Restore is -not- activated by deployment.

IAAS machines described under Compute are deployed with one (1) default volume type (home volume) with a minimum size of one (1) terabyte. Additional volumes can be included. Restore is -not- activated by default for these volumes.

### VOLUME SIZES.

Lab leaders and lab coordinators can request different volume sizes prior to machine deployment with a combined minimum of one (1) terabyte per machine.
Volume allocations can be increased, and new volumes can be added, throughout the machine duration.
Volume upgrades and new volumes are sized in terabyte steps with one (1) terabyte as the minimum allocation.
Volumes can -not- be downsized during the machine duration.

### DEPLOYMENT LEVELS.

Regular storage volumes are deployed with the following deployment levels: COMMITMENT storage that are deployed for a minimum of one (1) year or three (3) years; and ON-DEMAND storage that are deployed for a minimum of (1) month. Storage volumes on home machines are deployed as commitment storage with a minimum duration of one (1) year.

### RESTORE.

The archive and work volumes on the home machine are by default deployed with restore functionality that ensures nightly duplicate copies (backup) of data with the aim to protect against accidental deletions and accidental overwrites.
Copies are by default preserved for thirty (30) days.
The restore functionality consumes storage resources within the volume allocation.
The lab leaders and lab coordinators can request the default configuration to be turned off, change duplicate intervals, and/or remove duplicated data.
Lab leaders and lab coordinators may expand the restore functionality to other volumes or machines in accordance with their needs.

### Distribution.

Data in regular storage volumes are replicated three times across three physical storage machines to protect against data loss during equipment failures.
Please note that all data are stored in one (1) physical location in Trondheim, Norway.
Storage systems and physical locations may fail.
Thus, lab leaders are strongly advised to store at least one (1) copy of data under their control in a separate system outside HUNT Cloud to reduce the risk for unexpected and undesired data loss.
Replication to offsite tape can be activated for such increased distribution (see Tape below).

## NVMe storage

This is the service that deploy speed-optimized storage resources to virtual machines in labs via non-volatile memory express (NVMe) technology.

### Storage type.

NVMe resources are made available as block storage that are attached to compute machines as virtual storage volumes (virtual hard drives).

### VOLUME DEPLOYMENTS.

NVMe volumes can be attached to both home machines and IAAS machines. Volumes can be increased in size and new volumes can be added throughout the machine duration. Volume upgrades and new volumes are sized in gigabytes with hundred (100) gigabytes as the minimum allocation and minimum steps for upgrades.
Volumes can -not- be downsized during the machine duration.

### DEPLOYMENT LEVELS.

Lab leaders and lab coordinators can request two deployment levels for NVMe storage: COMMITMENT storage that are deployed for a minimum of one (1) year or three (3) years; and ON-DEMAND storage that are deployed for a minimum of (1) month. Storage volumes on home machines are deployed as commitment storage with a minimum duration of one (1) year.

### Distribution.

NVMe storage is intended for storage of temporary data duplicates during computation. Data is replicated two times across two physical storage machines to protect against data loss during equipment failures. Restore is -not- activated by default for these volumes.

## Tape storage

This is the service that write data to tape storage media for cost-effective backup, long-term preservation, and disaster recovery.

### Storage types.

Tape storage is provided as encrypted magnetic tape data storage units that utilizes the Linear Tape-Open (LTO) format. Lab leaders can request the following storage types:

- TAPE BACKUP: Intended for storing supplemental copies of active lab data (backups). Full copies of data from predefined storage locations within labs are written to single tapes at scheduled intervals and retained for a specified period.

- TAPE ARCHIVE: Intended for long-term, passive preservation of data. Full copies of designated data are written to two tapes for increased redundancy. Data are written once and retained for a specified period.

### Responsibilities.

Lab leaders are responsible for the identification of the data inside their lab that are to be written to tape, to specify the data retention length, and to specify the interval period for TAPE BACKUP jobs.
Service centers are responsible for tape data in their attached labs if lab subscriptions gets terminated before the tape retention period expire.
HUNT Cloud is responsible for the technical configuration and maintenance of tape systems, encryption keys, tape writes, tape preservation, data retrieval, and destruction of tapes.

### RETENTION AND RETRIEVAL.

Data written to tape can be retained for up to ten (10) years. Lab leaders can order data retrieval at any time during the retention period.
Note that the retrieval process includes manual steps and may involve tapes stored off-site and offline. Consequently, retrieval requests may take an extended period of time to complete.

### Distribution and destruction.

Tapes may be moved outside our data centers under a documented chain-of-custody procedure. Offsite and offline tapes are stored in protected zones in Trondheim, Norway, designed to withstand fire up to one (1) hour. Data will be irrevocably destroyed without notification after the retention period expires.

### Meter.

TAPE ARCHIVE is metered as a one-time charge per order for the total number of terabytes written to tape.
TAPE BACKUP is metered daily as the total number of terabytes written to tape during the retention period. To illustrate, backup of one terabyte of data written at a quarterly interval with one year retention will after a full year in operation be metered as 4 terabytes (4 copies of 1 terabyte).
The meter starts on the date the first data is written to tape, and ends when the retention period expires or when HUNT Cloud receives a termination request for the tape order. All meters end on the date HUNT Cloud receives a termination notice of the Services Agreement.

### Cost.

The cost per terabyte for the TAPE ARCHIVE and TAPE BACKUP services are specified in the *HUNT Cloud price list*.

### Billing.

Consumption is billed in the next quarter.

# TRANSFER

## General terms

The following terms apply to both internal and external kistas.

### Transfer type.

The kista services deploy short-lived and hardened SFTP-servers dedicated for specified one-way transfers.

### Responsibilities.

HUNT Cloud is responsible for the technical configuration and maintenance of physical and virtual networks, including access control, configuration, and maintenance of the transfer services. Data space leaders and lab leaders are responsible for approvals for transfers and network openings that they request. HUNT Cloud do -not- scan data uploaded to labs for malicious content or data corruption. The lab leader is therefore responsible for data integrity checks and/or checks for malicious contents for all transfers.

### Destruction.

Both internal and external kistas are automatically destroyed after thirty (30) days without further notice unless other durations are explicitly agreed in writing. All data stored in the service will be irrevocably destroyed. It is therefore the lab leaders responsibility to ensure that only duplicate copies of data are uploaded to the service.

### Meter, cost and billing.

The cost of internal and external kistas are listed in the *HUNT Cloud price list*. Transfer services consumption are billed quarterly.

## External kistas

The external kista service support labs with a compliant way to transport data in or out of labs in HUNT Cloud and to or from an external user located outside HUNT Cloud.

### AUTHORIZATION.

External kistas are ordered by lab leaders through the *HUNT Cloud external kista export order* and *HUNT Cloud external kista import order*. These agreements authorizes parties outside HUNT Cloud access to the service from pre-approved Internal addresses via public key authentication.

### DOCUMENTATION.

Security documentation for the external kista service aimed at external data parties is available on request.

### REQUIREMENTS.

Parties outside HUNT Cloud will need an organizational email, a computer connected to the Internet with a IP4 address, a network connection that allows communication over a TCP port specified by HUNT Cloud, and privileges on their local computer to install SFTP software for encrypted communication to access an external kista. Without these it will be impossible to access the service. Lab users access kistas from inside their lab.

## Internal kistas

The internal kista service support labs with a controlled way to transport data in or out of their lab and to or from other labs in HUNT Cloud.

### AUTHORIZATION.

Internal kistas are requested through the *HUNT Cloud internal kista transfer form*.
Lab leaders from the lab that make data available (uploader lab) can request kistas for transfers to other labs inside HUNT Cloud.

## Network openings

Lab leaders can request network openings for direct data transfers to external parties outside HUNT Cloud. These openings are intended for temporary or continuous transfers between individual labs such as lab instruments, collaborators, data archives etc.

### Authorization.

Lab leaders can order specific network openings in addition to the default network openings (see below) for data transfers to external parties outside HUNT Cloud through the *HUNT Cloud network opening form*.

### Default network openings.

Lab users are by default allowed to transfer data between their local machine and their lab. Such transfers are  protected in TLS-encrypted communication channels (VPN).
Lab users are by default allowed to initiate outbound traffic to the Internet from inside their lab over port 80 and 443 (http and https).
These network openings are open to allow lab users to download software and other Internet resources into their lab.
Other transfer channels are closed by the time of deployment.

### Network openings security.

Existing openings can be restricted on the request of the data space leader and lab leaders.
HUNT Cloud reserves the right to reject transfer requests if justified in security evaluations.
Sizes of individual data transfer to and from lab environments and to and from individual lab users are preserved for monitoring and retrospective audit capabilities.
The default transfer openings do -not- protect against data exfiltration from lab users with malicious intentions.
Additional security measures can be tailored for labs with the need for such increased transfer control.

### Meter, cost and billing.

The cost of network opening configurations are listed in the *HUNT Cloud price list*. Transfer services consumption are billed quarterly.

### Severity A.

This is a situation with critical business impact for the client that require immediate attention, such as expected data loss or unauthorized data exfiltration. Initial response time less than 1 hour, 24x7 access. The client commit to continuous 24x7 cooperation every day with the support team until resolution, otherwise HUNT Cloud may at its discretion decrease the Severity to level B.

### Severity B.

This is a situation with moderate business impact for the lab users, such as reduced service availability without the risk of data degradation or exfiltration. Initial response time less than 4 hours during business hours. The response level demands cooperation every day with the support team until resolution.

### Severity C.

This is a situation with minimum business impact for the lab users. Initial response time less than 72 hours during business hours. The situation will be resolved based on best effort. Requests from labs on the BLUE subscription level will be prioritized.

# SUPPORT

## Responsiveness

Support for the above services and billing is available at all subscription levels. Initial response time is the period from when lab users submit the support request to when a HUNT Cloud support engineer contacts the requester and start working on the support request. The initial response time varies with the business impact of the request, also known as Severity:

