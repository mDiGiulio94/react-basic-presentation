import React from "react";
import { CORE_CONCEPTS } from "../data";
import CoreConcept from "./Body";

export default function CoreConcepts() {
  return (
    <>
      <section id="core-concepts">
        <ul>
          {CORE_CONCEPTS.map((item) => (
            <CoreConcept key={item.title} {...item} />
          ))}
        </ul>
      </section>
    </>
  );
}
