import { Link } from "@heroui/react";
import { ROUTES } from "@chainstream/core";
import { useTranslation } from "@chainstream/ui-base";

export function HeaderBrand() {
  const { t } = useTranslation();

  return (
    <Link href={ROUTES.tokenList.home()} aria-label={t("extend.header.home")}>
      <img src="/brand.png" alt="Brand" className="max-lg:hidden h-8" />
      <img src="/brand-mini.png" alt="Brand" className="lg:hidden h-8" />
    </Link>
  );
}
