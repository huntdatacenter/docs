---
title: "Services specifications: Compute"
description: "Compute section of the HUNT Cloud Services Specifications (HCC-DOC101)."
category: Services
outline: [2, 2]
head:
  - - link
    - rel: alternate
      type: text/markdown
      href: /administer-science/services/specifications/compute.md
  - - link
    - rel: alternate
      type: application/pdf
      href: /administer-science/services/specifications/hunt-cloud-services-specifications-3-1.pdf
---

# Compute

**This section defines the compute services in HUNT Cloud: home machines, IAAS machines, and GPU accelerators.**

::: tip Version

This page is part of the agent friendly version of HUNT Cloud's [Services specifications](/administer-science/services/specifications). The current version is revision 3.1 from 2026-08-26. [Authoritative PDF version](/administer-science/services/specifications/hunt-cloud-services-specifications-3-1.pdf). [Markdown](/administer-science/services/specifications/compute.md){download} version of this page.

:::

- [General terms](#general-terms)
- [Home machine](#home-machine)
- [IAAS machines](#iaas-machines)
- [GPU accelerators](#gpu-accelerators)

## General terms

The following terms apply to all compute services.

### Restore

Default restore functionality for machine configurations (snapshots) are deployed by default. Snapshots are taken every ten (10) days and preserved for twenty (20) days.

### Software

Lab users may download, install and manage their own software to machines in their labs under a *bring-your-own-software* and *bring-your-own-software-license* model. Restriction to this service may be applied by lab leaders to accommodate specific security requirements.

### Resource definitions

One virtual computational thread (vCPU) is equivalent to one thread of a processor with hyper threading enabled. All machine types are deployed with one (1) terabyte of block storage as described under Store unless otherwise is specified by the lab leader. HUNT Cloud reserve the right to overcommit allocated computational resources on physical host machines which may cause variation in computational time depending on other activities on the same host machine.

## Home machine

This is a virtual machine that is deployed by default in all labs. Home machies come pre-configured with software for standard data analysis, including HUNT Cloud Workbench.

### Machine types

Home machines are deployed with the default.c1 machine type that holds two (2) computational threads and eight gigabyte of memory (vRAM). Lab leaders and lab coordinators can request upgrades to other machine types as specified in the *HUNT Cloud price list* throughout the lab subscription period. GPU accelerators can -not- be attached to home machines.

### Deployment levels

Home machines are deployed with the COMMITMENT deployment level as specified in the *HUNT Cloud price list* for the entire Lab subscription period. The minimum deployment length is one (1) year.

### Responsibilities

The home machine and attached storage is deployed as a Platform-as-a-Service. This means that HUNT Cloud holds the responsibility for the machine configuration, user management and technical storage deployments, while the lab leader holds the responsibility for data management, software management and machine restarts.

### Destruction

Home machines are destroyed as part of the Lab termination as describe under Lab. Machine configurations, software and data that are stored on the machine will be irrevocably destroyed.

### Meter

Usage is metered in YEARS (365 days). Individual machine meters starts on the date of individual machine deployments and ends on the date HUNT Cloud receives an termination request for the lab.

### Cost

The cost of individual machine types is specified in the *HUNT Cloud price list*.
Access to the three (3) year COMMITMENT machine type cost requires a running three (3) year data space subscription.
COMMITMENT machines may be upgraded throughout the lab duration.
The cost for such an upgrade is calculated as the differences between the new and original machine for the full commitment period divided by the total number of days in the commitment period multiplied by the number of remaining days until the commitment period ends.

### Billing

Home machines are billed quarterly upon renewal. Refund is not applicable if home machines gets terminated before the expiration of the subscription period.

## IAAS machines

This the service where lab leaders or lab coordinators can deploy one or more additional virtual machines to their lab, including highly affordable SPOT machine types intended for time-limited analysis.

### Machine types

Available machine types with various allocations of computational resources are specified in the *HUNT Cloud price list*. Lab leaders and lab coordinators can request changes in machine types throughout the machine deployment period. GPU accelerators can be attached to IAAS machines.

### Deployment levels

Lab leaders can request the following deployment levels for IAAS machines as long as the requested resources are available:

- ON-DEMAND machines that provides reliable access to resources. ON-DEMAND machines are deployed for a minimum of thirty (30) days.
- SPOT machine that provide cost-reduced resources for time-limited analysis. SPOT machines are deployed for a maximum of thirty (30) days at a time.

### Responsibilities

Additional IAAS machines are deployed as Infrastructure-as-a-Service. HUNT Cloud is responsible for the deployment of these machines with a clean operating system, one (1) default user with administrative privileges, and the deployment of the restore functionality for the system configuration as described under general terms above. Lab users are responsible for all other aspect of these machines, including configuration management, user management, software management, machine restarts and data management.

### Resource prioritization

The deployment levels utilizes the same resource pool. Therefore, we do reserve the right to prioritize computational resources in the following order if computational resources are in demand: SPOT machines will be terminated if ON-DEMAND machines or COMMITMENT machines are in need of resources.

### Shelving

Lab leaders and lab coordinators can order a temporary pause (deactivation) of IAAS machines in their lab for cost optimization (shelving). Shelved machines can be reactivated when needed. Shelved machine types are not metered, although note that storage volumes attached to shelved machines are metered throughout the shelving period.

### Destruction

Lab leaders and lab coordinators can order destruction of IAAS machines.
SPOT machines will automatically be destroyed after thirty (30) days without further notice if no termination order is received sooner.
Machine configurations, software and data store on terminated machines will be irrevocably destroyed.

### Meter

Usage is metered in days. Individual machine meters starts on the date of individual machine deployments and ends on the date HUNT Cloud receives an termination request for individual machines from the lab leader or when individual machines are terminated by HUNT Cloud. All meters ends on the date HUNT Cloud receives a termination of the Lab, Data space or Services Agreement.

### Cost

The cost of individual machine types for each deployment category is specified in the *HUNT Cloud price list*.

### Billing

Consumption are billed quarterly.

## GPU accelerators

This is the service where graphics processing units (GPUs) are attached to IAAS machines in labs for accelerated computing.

### Deployment

Available GPU types are specified in the *HUNT Cloud price list*. GPUs are deployment on a ON-DEMAND deployment level. GPUs requires an accompanying IAAS machines for attachment. One to many GPUs can be attached to the same machine depeding on GPU type and availability. Attached GPU types can -not- be changed during the IAAS machine duration.

### Responsibilities

HUNT Cloud is responsible to attachment ordered GPUs to an accompanying IAAS machine via passthrough technology and make these accessible for lab users via a default configuration of drivers and toolkits. Lab users are responsible for all other aspect of the GPU use, including installations of alternative drivers or software, and installation of analytical models.

### Resource prioritization

GPU type availability may vary over time. Time of reservation is used for prioritization between labs if resources are in demand.

### Destruction

GPU types are terminated together with its accompanying IAAS machine (see above).

### Meter

Usage is metered in days. Individual GPU meters starts on the date of the accompanying IAAS machine deployment and ends on the date HUNT Cloud receives an termination request for the machine.

### Cost

The cost of individual GPU types for each deployment category is specified in the *HUNT Cloud price list*.

### Billing

Consumption are billed quarterly.
