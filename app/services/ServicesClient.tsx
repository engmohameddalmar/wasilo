"use client";

import PageHeader from "@/components/PageHeader";
import Services from "@/components/Services";

export default function ServicesClient() {
  return (
    <>
      <PageHeader title="Services that take you" titleSecond="from website to system">
        We design, build, host and support it.
      </PageHeader>
      <Services showHeading={false} />
    </>
  );
}
