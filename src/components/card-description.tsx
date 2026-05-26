import React from 'react';

export function CardDesc() {
  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex gap-3.5">
        <span>01</span>
        <span>The weekly scan</span>
      </div>
      <div>
        <p>Thousands of stocks, one shortlist.</p>
      </div>
      <div>
        <p>
          Kolo scans the market and surfaces the handful of names doing
          something genuinely interesting — a breakout, a reversal, a real shift
          in narrative. Not daily noise. Things that matter on a 6–12 month
          horizon.
        </p>
      </div>
    </div>
  );
}
