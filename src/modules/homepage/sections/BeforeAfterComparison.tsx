import React from "react";

import { HOMEPAGE_BEFORE_AFTER } from "@/modules/homepage/constants";

import BeforeAfter from "@/components/shared/BeforeAfter";

function BeforeAfterComparison() {
  return (
    <div className="mx-auto my-8 mb-16 max-w-[1200px] px-4 sm:px-6 lg:px-8">
      <BeforeAfter
        beforeImage={HOMEPAGE_BEFORE_AFTER.beforeImage}
        afterImage={HOMEPAGE_BEFORE_AFTER.afterImage}
        beforeImageAlt={HOMEPAGE_BEFORE_AFTER.beforeImageAlt}
        afterImageAlt={HOMEPAGE_BEFORE_AFTER.afterImageAlt}
      />
    </div>
  );
}

export default BeforeAfterComparison;
