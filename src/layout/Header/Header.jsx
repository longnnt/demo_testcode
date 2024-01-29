import React from "react";
import { TopInfo } from "../../components/Header/TopInfo";
import { MiddleHeader } from "../../components/Header/MiddleHeader";
import { BotHeader } from "../../components/Header/BotHeader";

export const Header = () => {
  return (
    <>
      <TopInfo />
      <MiddleHeader />
      <BotHeader />
    </>
  );
};
