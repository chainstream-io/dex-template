import { SettingsModal, TradeSettingsModal } from "@chainstream/ui-dex";
import { LaunchPadModal } from "@chainstream/ui-launchpad";
import { lazy, Suspense } from "react";

const modals = [
  lazy(() => import("@chainstream/ui-dex/dist/components/modals/SearchModal")),
  lazy(() => import("@chainstream/ui-dex/dist/components/modals/WebviewModal")),
  lazy(() => import("@chainstream/ui-dex/dist/components/modals/ReceiveModal")),
  lazy(() => import("@chainstream/ui-dex/dist/components/modals/AssetSelectModal")),
  lazy(() => import("@chainstream/ui-dex/dist/components/modals/TokenSelectModal")),
  lazy(() => import("@chainstream/ui-dex/dist/components/modals/SwapModal")),
  lazy(() => import("@chainstream/ui-dex/dist/components/modals/LanguageModal")),
  lazy(() => import("@chainstream/ui-dex/dist/components/modals/TransferModal")),
];

export function Modals() {
  return (
    <>
      <Suspense>
        {modals.map((Modal, index) => (
          <Modal key={index} />
        ))}
      </Suspense>
      <SettingsModal />
      <TradeSettingsModal />
      <LaunchPadModal />
    </>
  );
}
