import React from "react";
import { InfoModal } from "../layout/InfoModal";

interface KyroScoreModalProps {
  visible: boolean;
  onClose: () => void;
}

/** One explanation of the score, opened from every place a score appears. */
export const KyroScoreModal: React.FC<KyroScoreModalProps> = ({ visible, onClose }) => (
  <InfoModal
    visible={visible}
    onClose={onClose}
    title="What's a Kyro Score?"
    paragraphs={[
      "It's how much energy something is likely to leave you with, from 0 (drained) to 100 (energized).",
      "Kyro starts with how an event usually leaves you. It takes points off for a full day beforehand and for going without a break. A 90-minute break lets you start fresh again.",
      "A day's score is the average of its events. It's a guide, not a grade.",
    ]}
  />
);
