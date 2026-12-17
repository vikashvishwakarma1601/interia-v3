import React from "react";

import BeforeAfter from "@/components/shared/BeforeAfter";

function BeforeAfterComparison() {
  return (
    <div className="mx-auto my-8 mb-16 max-w-[1200px] px-4 sm:px-6 lg:px-8">
      <BeforeAfter
        beforeImage="https://plus.unsplash.com/premium_photo-1723901831135-782c98d8d8e0?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        afterImage="https://plus.unsplash.com/premium_photo-1683140814137-39263758c8a4?q=80&w=2747&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        beforeImageAlt="Before image"
        afterImageAlt="After image"
      />
    </div>
  );
}

export default BeforeAfterComparison;
