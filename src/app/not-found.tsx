"use client";

import NextError from "next/error";

/** Fallback for requests outside any locale segment. */
export default function GlobalNotFound() {
  return (
    <html lang="ar" dir="rtl">
      <body>
        <NextError statusCode={404} />
      </body>
    </html>
  );
}
