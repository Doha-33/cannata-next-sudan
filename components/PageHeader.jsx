"use client";
import React from "react";
import { useTranslation } from "react-i18next";

export default function PageHeader({ titleKey }) {
  const { t } = useTranslation();

  return (
    <div className="serv">
      <div className="container">
        <h1>{t(titleKey)}</h1>
        <p>
          {t("home")} / {t(titleKey)}
        </p>
      </div>
    </div>
  );
}