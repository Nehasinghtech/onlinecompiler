"use client";

import { useMemo, useState } from "react";
import type { SyllabusEntry } from "@/lib/syllabus";
import { getTopicAnswer } from "@/lib/syllabus";

type SyllabusViewerProps = {
  syllabus: SyllabusEntry;
};

export function SyllabusViewer({ syllabus }: SyllabusViewerProps) {
  const [sectionIndex, setSectionIndex] = useState(0);
  const [topic, setTopic] = useState(syllabus.sections[0]?.topics[0] ?? "");

  const selectedSection = syllabus.sections[sectionIndex] ?? syllabus.sections[0];
  const topicList = selectedSection?.topics ?? [];

  const answer = useMemo(() => {
    if (!selectedSection || !topic) {
      return { summary: "Select a topic from the sidebar to view its answer.", example: "", syntax: "", tip: "" };
    }

    return getTopicAnswer(syllabus.id, syllabus.name, selectedSection.title, topic);
  }, [selectedSection, syllabus.id, syllabus.name, topic]);

  return (
    <section className="syllabus-workspace">
      <aside className="syllabus-sidebar">
        <h3>{syllabus.name} Roadmap</h3>

        <label htmlFor="module-select">Module</label>
        <select
          id="module-select"
          value={sectionIndex}
          onChange={(event) => {
            const index = Number(event.target.value);
            setSectionIndex(index);
            setTopic(syllabus.sections[index]?.topics[0] ?? "");
          }}
        >
          {syllabus.sections.map((section, index) => (
            <option key={section.title} value={index}>
              Module {index + 1}: {section.title}
            </option>
          ))}
        </select>

        <label htmlFor="topic-select">Topic</label>
        <select id="topic-select" value={topic} onChange={(event) => setTopic(event.target.value)}>
          {topicList.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <div className="syllabus-topic-list">
          {topicList.map((item) => (
            <button
              key={item}
              type="button"
              className={`syllabus-topic-item ${topic === item ? "syllabus-topic-item-active" : ""}`}
              onClick={() => setTopic(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </aside>

      <article className="syllabus-content">
        <h2>{topic || "Topic"}</h2>
        <p className="syllabus-content-module">{selectedSection?.title}</p>

        <div className="syllabus-answer-box">
          <p>
            <strong>Concept:</strong> {answer.summary}
          </p>
          <p>
            <strong>Example:</strong> {answer.example}
          </p>
          <p>
            <strong>Syntax:</strong>
          </p>
          <pre>{answer.syntax}</pre>
          <p>
            <strong>Tip:</strong> {answer.tip}
          </p>
        </div>
      </article>
    </section>
  );
}
