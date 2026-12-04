import { Download, RefreshCw, Upload } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId } from "react";

import BaseButton from "@/components/generic/BaseButton/base-button.component";
import { ButtonVariant } from "@/components/generic/BaseButton/button-config";

import styles from "./WorkspaceModalBody.module.scss";

export default function WorkspaceModalBody() {
  const translate = useTranslations("workspaceModal");
  const failureId = useId();

  return (
    <div className={styles.workspace_modal_body}>
      <section className={styles.workspace_modal_body__section}>
        <h3>{translate("storageHeading")}</h3>
        <p>{translate("storageNotice")}</p>
        <div className={styles.workspace_modal_body__actions}>
          <BaseButton variant={ButtonVariant.Primary} disabled>
            <Download size={15} aria-hidden="true" />
            {translate("export")}
          </BaseButton>
          <BaseButton variant={ButtonVariant.Secondary} disabled>
            <Upload size={15} aria-hidden="true" />
            {translate("import")}
          </BaseButton>
        </div>
      </section>

      <section className={styles.workspace_modal_body__section}>
        <h3>{translate("demoHeading")}</h3>
        <p>{translate("demoDescription")}</p>
        <div className={styles.workspace_modal_body__controls}>
          <label className={styles.workspace_modal_body__toggle}>
            <input type="checkbox" disabled />
            <span>{translate("slow")}</span>
          </label>
          <label className={styles.workspace_modal_body__toggle}>
            <input type="checkbox" disabled />
            <span>{translate("noResults")}</span>
          </label>
          <div className={styles.workspace_modal_body__field}>
            <label htmlFor={failureId}>{translate("failNext")}</label>
            <select id={failureId} defaultValue="" disabled>
              <option value="">{translate("failureNone")}</option>
              <option value="ingestion">{translate("failureIngestion")}</option>
              <option value="chat">{translate("failureChat")}</option>
              <option value="tool">{translate("failureTool")}</option>
            </select>
          </div>
        </div>
      </section>

      <section className={styles.workspace_modal_body__section}>
        <h3>{translate("resetHeading")}</h3>
        <p>{translate("resetDescription")}</p>
        <div className={styles.workspace_modal_body__actions}>
          <BaseButton variant={ButtonVariant.Secondary} disabled>
            <RefreshCw size={15} aria-hidden="true" />
            {translate("reset")}
          </BaseButton>
        </div>
      </section>
    </div>
  );
}
