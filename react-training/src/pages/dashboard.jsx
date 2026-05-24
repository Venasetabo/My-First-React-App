import { useState } from "react";
import MainLayout from "../components/shared/main-layout";
import Forums from "../components/all-forums";

export default function Dashboard() {
  return (
    <MainLayout>
      <Forums />
    </MainLayout>
  );
}
