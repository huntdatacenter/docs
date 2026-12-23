---
title: "Services specifications: Storage"
description: "Storage section of the HUNT Cloud Services Specifications (HCC-DOC101)."
category: Services
outline: [2, 2]
head:
  - - link
    - rel: alternate
      type: text/markdown
      href: /administer-science/services/specifications/storage.md
  - - link
    - rel: alternate
      type: application/pdf
      href: /administer-science/services/specifications/hunt-cloud-services-specifications-3-1.pdf
---

# Storage

**This section defines the storage services in HUNT Cloud: regular storage, NVMe storage, and tape storage.**

::: tip Version

This page is part of the agent friendly version of HUNT Cloud's [Services specifications](/administer-science/services/specifications). The current version is revision 3.1 from 2026-08-26. [Authoritative PDF version](/administer-science/services/specifications/hunt-cloud-services-specifications-3-1.pdf). [Markdown](/administer-science/services/specifications/storage.md){download} version of this page.

:::

- [General terms](#general-terms)
- [Regular storage](#regular-storage)
- [NVMe storage](#nvme-storage)
- [Tape storage](#tape-storage)

## General terms

The following terms apply to both regular storage and NVMe storage.

### Responsibilities

HUNT Cloud is responsible for the technical configuration and maintenance of the storage system, volume deployments, and restore functionality on archive and work volumes on home machines.
Lab leaders are responsible for data uploads, data management, data integrity checks, and to migrate data off lab machines prior to machine destructions.
Lab leaders are responsible for accidental deletions and accidental overwrites of data caused by lab users.
HUNT Cloud accepts no liability for damage to data preserved in labs as the data space leader and lab leaders have the responsibility to store at least one copy of data under their control outside HUNT Cloud.
HUNT Cloud offer guidance on data integrity planning to data space leaders and lab leaders.

### Destruction

All volumes that are attached to an individual lab machine, including data stored on these volumes, will be irrevocably deleted when the machine is destroyed (see Compute and Labs).
Lab leaders or lab coordinators can request termination of individual volumes throughout the lab duration.

### Terabyte definition

For clarification, one (1) terabyte of claimed storage is defined as 2^40 bytes. Please note that computers allocate storage in base 2 mathematics (2^40 bytes = 1,099,511,627,776 bytes) and report the allocation attached to machines in base 10 mathematics (10^12 bytes = 1,000,000,000,000 bytes). The discrepancy between the two systems cause volume allocations to be observed in the machines as a lower number than the terabytes claimed. To illustrate, an allocation of one (1) terabyte storage will be reported, and have an operational capacity, of 0.91 terabytes when attached to a machine (10^12 bytes / 2^40 bytes = 0.91 terabytes).

### Meter

Usage is metered by the total number of terabytes that are attached to one Data space across all labs per day for ON-DEMAND storage and in YEARS (365 days) for COMMITMENT storage.
The total number of terabytes is defined as allocated storage across all labs attached to one data space, including COMMITMENT storage. Storage provided under a pilot period or free quota is -not- included in the calculation.
Meters starts on the date individual volumes are allocated to machine deployments and ends on the date HUNT Cloud receives a termination request for individual volumes, individual machines or individual labs.
All meters ends on the date HUNT Cloud receives a termination of the Data space or Services Agreement.

### Cost

The cost per terabyte is specified in the *HUNT Cloud price list*.
The total cost is calculated by multiplying the number of terabytes in each storage tier with the terabyte price for this tier after subtracting terabytes for COMMITMENT storage. To illustrate, a total allocation of 25 terabytes where 10 terabytes is COMMITMENT storage will be defined as 15 terabytes multiplied by the price for the "Next 90 TB" tier.
COMMITMENT storage may be upgraded throughout the lab duration. The cost for such an upgrade is calculated as the differences between the new and original terabyte commitment for the full commitment period divided by the total number of days in the commitment period multiplied by the number of remaining days until the commitment period ends.
Access to the three (3) year COMMITMENT storage cost requires a running three (3) year data space subscription.
A quarterly statement detailing usage and cost are to be made available to the data space leader and lab leaders.

### Billing

Consumption of ON-DEMAND storage is billed quarterly. COMMITMENT storage is billed as one (1) year or three (3) years subscriptions in the next quarter. Upgrade of COMMITMENT storage are billed in the next quarter. Refund is not applicable if COMMITMENT storage gets terminated before the expiration of the subscription period.

## Regular storage

This is the service that deploy regular storage resources to virtual machines in labs.

### Storage type

Storage resources are made available as block storage that are attached to compute machines as virtual storage volumes (virtual hard drives). The regular storage type utilizes physical hard drives as its underlying storage medium.

### VOLUME TYPES

Home machines are by default deployed with one (1) volume type of regular storage that is private to the lab users (home volume) with a fixed 100 GB total size per lab, and three (3) volume types of regular storage with flexible sizing that are shared among all lab users in one lab:

- WORK volume intended for day-to-day activities. Restore is activated by deployment.
- ARCHIVE volume intended for long term data archiving. Restore is activated by deployment.
- SCRATCH volume intended for temporary files. Restore is -not- activated by deployment.

IAAS machines described under Compute are deployed with one (1) default volume type (home volume) with a minimum size of one (1) terabyte. Additional volumes can be included. Restore is -not- activated by default for these volumes.

### VOLUME SIZES

Lab leaders and lab coordinators can request different volume sizes prior to machine deployment with a combined minimum of one (1) terabyte per machine.
Volume allocations can be increased, and new volumes can be added, throughout the machine duration.
Volume upgrades and new volumes are sized in terabyte steps with one (1) terabyte as the minimum allocation.
Volumes can -not- be downsized during the machine duration.

### DEPLOYMENT LEVELS

Regular storage volumes are deployed with the following deployment levels: COMMITMENT storage that are deployed for a minimum of one (1) year or three (3) years; and ON-DEMAND storage that are deployed for a minimum of (1) month. Storage volumes on home machines are deployed as commitment storage with a minimum duration of one (1) year.

### Restore

The archive and work volumes on the home machine are by default deployed with restore functionality that ensures nightly duplicate copies (backup) of data with the aim to protect against accidental deletions and accidental overwrites.
Copies are by default preserved for thirty (30) days.
The restore functionality consumes storage resources within the volume allocation.
The lab leaders and lab coordinators can request the default configuration to be turned off, change duplicate intervals, and/or remove duplicated data.
Lab leaders and lab coordinators may expand the restore functionality to other volumes or machines in accordance with their needs.

### Distribution

Data in regular storage volumes are replicated three times across three physical storage machines to protect against data loss during equipment failures.
Please note that all data are stored in one (1) physical location in Trondheim, Norway.
Storage systems and physical locations may fail.
Thus, lab leaders are strongly advised to store at least one (1) copy of data under their control in a separate system outside HUNT Cloud to reduce the risk for unexpected and undesired data loss.
Replication to offsite tape can be activated for such increased distribution (see Tape below).

## NVMe storage

This is the service that deploy speed-optimized storage resources to virtual machines in labs via non-volatile memory express (NVMe) technology.

### Storage type

NVMe resources are made available as block storage that are attached to compute machines as virtual storage volumes (virtual hard drives).

### VOLUME DEPLOYMENTS

NVMe volumes can be attached to both home machines and IAAS machines. Volumes can be increased in size and new volumes can be added throughout the machine duration. Volume upgrades and new volumes are sized in gigabytes with hundred (100) gigabytes as the minimum allocation and minimum steps for upgrades.
Volumes can -not- be downsized during the machine duration.

### DEPLOYMENT LEVELS

Lab leaders and lab coordinators can request two deployment levels for NVMe storage: COMMITMENT storage that are deployed for a minimum of one (1) year or three (3) years; and ON-DEMAND storage that are deployed for a minimum of (1) month. Storage volumes on home machines are deployed as commitment storage with a minimum duration of one (1) year.

### Distribution

NVMe storage is intended for storage of temporary data duplicates during computation. Data is replicated two times across two physical storage machines to protect against data loss during equipment failures. Restore is -not- activated by default for these volumes.

## Tape storage

This is the service that write data to tape storage media for cost-effective backup, long-term preservation, and disaster recovery.

### Storage types

Tape storage is provided as encrypted magnetic tape data storage units that utilizes the Linear Tape-Open (LTO) format. Lab leaders can request the following storage types:

- TAPE BACKUP: Intended for storing supplemental copies of active lab data (backups). Full copies of data from predefined storage locations within labs are written to single tapes at scheduled intervals and retained for a specified period.

- TAPE ARCHIVE: Intended for long-term, passive preservation of data. Full copies of designated data are written to two tapes for increased redundancy. Data are written once and retained for a specified period.

### Responsibilities

Lab leaders are responsible for the identification of the data inside their lab that are to be written to tape, to specify the data retention length, and to specify the interval period for TAPE BACKUP jobs.
Service centers are responsible for tape data in their attached labs if lab subscriptions gets terminated before the tape retention period expire.
HUNT Cloud is responsible for the technical configuration and maintenance of tape systems, encryption keys, tape writes, tape preservation, data retrieval, and destruction of tapes.

### RETENTION AND RETRIEVAL

Data written to tape can be retained for up to ten (10) years. Lab leaders can order data retrieval at any time during the retention period.
Note that the retrieval process includes manual steps and may involve tapes stored off-site and offline. Consequently, retrieval requests may take an extended period of time to complete.

### Distribution and destruction

Tapes may be moved outside our data centers under a documented chain-of-custody procedure. Offsite and offline tapes are stored in protected zones in Trondheim, Norway, designed to withstand fire up to one (1) hour. Data will be irrevocably destroyed without notification after the retention period expires.

### Meter

TAPE ARCHIVE is metered as a one-time charge per order for the total number of terabytes written to tape.
TAPE BACKUP is metered daily as the total number of terabytes written to tape during the retention period. To illustrate, backup of one terabyte of data written at a quarterly interval with one year retention will after a full year in operation be metered as 4 terabytes (4 copies of 1 terabyte).
The meter starts on the date the first data is written to tape, and ends when the retention period expires or when HUNT Cloud receives a termination request for the tape order. All meters end on the date HUNT Cloud receives a termination notice of the Services Agreement.

### Cost

The cost per terabyte for the TAPE ARCHIVE and TAPE BACKUP services are specified in the *HUNT Cloud price list*.

### Billing

Consumption is billed in the next quarter.
