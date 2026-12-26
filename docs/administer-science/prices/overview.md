---
title: Price overview
category: HUNT Cloud
permalink: /administer-science/prices/overview
outline: 2-3
description: This page gives an introduction to the pricing of services in HUNT Cloud.
---

# Price overview

**This page gives you an introduction to our prices.**

[[toc]]

## What you pay for

Your total lab cost is the sum of three building blocks:

- **Lab subscription** - a fixed annual fee per lab.
- **Compute** - running costs for the machines you use.
- **Storage** - running costs for the data you store.

Transport services and support are included in your lab subscription without additional cost.

::: tip Supporting documents

This overview should be read together with the [services specifications](/administer-science/services/specifications) and [price list](/administer-science/prices/pricelist). The specifications detail the included services, and the price list specifies individual unit prices.

:::



## Lab subscription

Each lab requires a lab subscription. This is a fixed annual fee that covers support, security updates and the mandatory entry machine that controls user access in the lab.

## Compute services

Compute services provide processing power for your scientific analysis. You can deploy machines of different sizes in your lab, from small home machines for daily work to larger IAAS machines or GPU accelerators for intensive computations. Available [machine types](/administer-science/services/machine-types) and current costs are detailed in our [price list](/administer-science/prices/pricelist).

Compute resources are priced under three models. ON-DEMAND and SPOT machines are paid per day when active, while COMMITMENT is prepaid for the full period:

- **COMMITMENT**: You pay upfront for 1 or 3 years of continuous use. This is best for predictable, long-running workloads such as your lab's home machine for daily analysis.
- **ON-DEMAND**: You are billed per day for the time the machine is active. This is ideal when you need additional machines during intensive analysis periods. ON-DEMAND IAAS machines require a minimum deployment of 30 days.
- **SPOT**: You are billed per day at 50% of regular prices. These machines use surplus system capacity and are limited to 30 days per deployment. This option is best for fault-tolerant batch work. SPOT machines are automatically destroyed after 30 days.

GPU accelerators can be attached to IAAS machines and are billed per day. See the [GPU accelerator types](/administer-science/services/machine-types#gpu-accelerator-types) page for available models and specifications.

## Storage services

Storage services hold the data in your lab and are billed per day by the terabyte, aggregated across all labs under one data space. The more you store, the lower your per-terabyte price. Volume discounts are automatically calculated and apply at tiers: first 10 TB, next 90 TB, and beyond 100 TB. Available storage types and current costs are detailed in our [price list](/administer-science/prices/pricelist).

You can choose between three storage types:

- **Regular storage**: Default block storage for day-to-day data and analysis.
- **Speed-optimized storage (NVMe)**: High-performance storage for I/O-intensive workloads such as GPU analysis and large-scale simulations.
- **Tape storage**: Cost-effective long-term preservation and duplicate copies for archiving.

## Transport services

Transport services let you move data in and out of your lab. Internal kistas (to other HUNT Cloud labs) and external kistas (to outside collaborators) are provided without additional cost, as are network openings for external connectivity.

## Support

Support is included in your lab subscription and covers all services and billing inquiries.

## Others

- **Metering**: The metering sections in the [services specifications](/administer-science/services/specifications) specify how individual service units in the price lists are measured.
- **Costs**: The cost sections in the services specifications reference the price list and specify how costs are calculated when they are adjusted over the service period.
- **Billing**: The billing sections in the services specifications specify when fees are billed.

