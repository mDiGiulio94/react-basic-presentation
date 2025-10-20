import React, { useState } from "react";
import TabComponent from "./TabComponent";
import { EXAMPLES } from "../data";
import Section from "./Section";
import Tabs from "./Tabs";

export default function ExamplesComp() {
  const [selection, setSelection] = useState();

  const handleClick = (selectedButton) => {
      setSelection(selectedButton);
      console.log(selectedButton)
  };

  return (
    <Section title="Examples" id="examples">
          <Tabs
              buttonsContainer="menu"
        buttons={
          <>
            <TabComponent
              onClick={selection === "components"}
              onSelect={() => handleClick("components")}
            >
              Components
            </TabComponent>
            <TabComponent
              onClick={selection === "jsx"}
              onSelect={() => handleClick("jsx")}
            >
              JSX
            </TabComponent>
            <TabComponent
              onClick={selection === "props"}
              onSelect={() => handleClick("props")}
            >
              Props
            </TabComponent>
            <TabComponent
              onClick={selection === "state"}
              onSelect={() => handleClick("state")}
            >
              State
            </TabComponent>
          </>
        }
      >
        {!selection ? (
          <p>Select a topic</p>
        ) : (
          <div id="tab-content">
            <h3>{EXAMPLES[selection].title}</h3>
            <p>{EXAMPLES[selection].description}</p>
            <pre>
              <code>{EXAMPLES[selection].code}</code>
            </pre>
          </div>
        )}
      </Tabs>
    </Section>
  );
}
