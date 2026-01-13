import type { Meta, StoryObj } from "@storybook/react";
import { Card } from "./Card";
import { Button } from "../Button/Button";

const meta = {
  title: "Components/Card",
  component: Card,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    shadow: {
      control: "boolean",
    },
    footer: {
      control: false, // Hide from controls as it's a ReactNode
      table: {
        disable: true, // Completely hide from the controls table
      },
    },
    children: {
      control: "text",
    },
  },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Card Title",
    children: "This is the card content. You can put any content here.",
  },
};

export const WithFooter: Story = {
  args: {
    title: "Card with Footer",
    children: "This card has a footer section with action buttons.",
    footer: (
      <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
        <Button label="Cancel" variant="secondary" size="small" />
        <Button label="Save" variant="primary" size="small" />
      </div>
    ),
  },
};

export const WithImage: Story = {
  args: {
    title: "Beautiful Landscape",
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400",
    children:
      "This card includes an image at the top. Perfect for showcasing visual content.",
  },
};

export const NoShadow: Story = {
  args: {
    title: "Card Without Shadow",
    children: "This card has no shadow effect.",
    shadow: false,
  },
};

export const LongContent: Story = {
  args: {
    title: "Card with Long Content",
    children: (
      <div>
        <p>
          This card demonstrates how it handles longer content. The card will
          expand to accommodate the content while maintaining its structure.
        </p>
        <p>
          You can include multiple paragraphs, lists, or any other HTML elements
          within the card content area.
        </p>
        <ul>
          <li>Feature one</li>
          <li>Feature two</li>
          <li>Feature three</li>
        </ul>
      </div>
    ),
  },
};

export const CompleteCard: Story = {
  args: {
    title: "Complete Card Example",
    imageUrl:
      "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=400",
    children: (
      <div>
        <p>
          This is a complete card example with an image, title, content, and
          footer. It showcases all the features of the Card component.
        </p>
      </div>
    ),
    footer: (
      <div
        style={{
          display: "flex",
          gap: "8px",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: "12px", color: "#666" }}>
          Last updated: Today
        </span>
        <div style={{ display: "flex", gap: "8px" }}>
          <Button label="Share" variant="secondary" size="small" />
          <Button label="Learn More" variant="primary" size="small" />
        </div>
      </div>
    ),
  },
};
