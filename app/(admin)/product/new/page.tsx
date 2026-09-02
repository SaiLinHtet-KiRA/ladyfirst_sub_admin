"use client";

import { useRouter } from "next/navigation";
import { useCreateProductMutation } from "@/store/api/product";
import { useState } from "react";
import { FormInput, SubmitButton } from "@/components/Login";
import SizeSelector from "@/components/Product/SizeSelector";
import SelectField from "@/components/Product/SelectField";
import Section from "@/components/Product/Section";
import MeasurementInput from "@/components/Product/MeasurementInput";
import ImageCard from "@/components/Product/ImageCard";
import AddImageCard from "@/components/Product/AddImageCard";

const statusOptions = [
  "active",
  "sold",
  "pending",
  "expired",
  "destroyed",
  "donated",
  "returned",
  "bidding",
] as const;

const conditionOptions = [
  "new_with_tags",
  "like_new",
  "gently_used",
  "good",
  "fair",
  "worn_vintage",
] as const;

export default function ProductNewPage() {
  const router = useRouter();
  const [CreateProduct, { isLoading: isSaving }] = useCreateProductMutation();
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "active",
    original_price: "",
    second_hand_price: "",
    size: [] as string[],
    condition: "",
    color: "",
    width_cm: "",
    height_cm: "",
    depth_cm: "",
    start_drop_cm: "",
    chest_bust: 0,
    waist: 0,
    hip: 0,
    inseam: 0,
    foot_size_us: 0,
    top_length: "",
    bottom_length: "",
    shoulder: "",
    sleeve: "",
  });

  const update = (key: string, value: string | number | string[]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const [uploadedImages, setUploadedImages] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const handleAddImages = (files: FileList) => {
    const newFiles = Array.from(files);
    const newUrls = newFiles.map((file) => URL.createObjectURL(file));
    setUploadedImages((prev) => [...prev, ...newFiles]);
    setPreviewUrls((prev) => [...prev, ...newUrls]);
  };

  const handleRemovePreview = (index: number) => {
    URL.revokeObjectURL(previewUrls[index]);
    setUploadedImages((prev) => prev.filter((_, i) => i !== index));
    setPreviewUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await CreateProduct({
      name: form.title,
      description: form.description,
      price: Number(form.second_hand_price) || 0,
      stock: 1,
      category: "",
      image: "",
    }).unwrap();
    router.push("/product");
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-y-auto">
      <div className="flex items-center gap-3">
        <button
          onClick={() => router.back()}
          className="p-1 hover:bg-accent rounded-lg transition-colors cursor-pointer"
        >
          <svg className="w-5 h-5 text-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 className="text-lg font-semibold text-foreground">New Product</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div className="flex items-end gap-3">
              <div className="flex-1">
                <FormInput
                  id="title"
                  label="Title"
                  value={form.title}
                  onChange={(v) => update("title", v)}
                />
              </div>
              <SelectField
                label="Status"
                value={form.status}
                onChange={(v) => update("status", v)}
                options={statusOptions.map((s) => ({ value: s, label: s }))}
                className="w-40"
              />
            </div>

            <Section title="Details">
              <div className="grid grid-cols-2 gap-3">
                <FormInput
                  id="color"
                  label="Color"
                  value={form.color}
                  onChange={(v) => update("color", v)}
                />
                <SelectField
                  label="Condition"
                  value={form.condition}
                  onChange={(v) => update("condition", v)}
                  options={conditionOptions.map((c) => ({ value: c, label: c.replace(/_/g, " ") }))}
                />
              </div>
              <div className="space-y-3">
                <SizeSelector
                  value={form.size}
                  onChange={(v) => update("size", v)}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <FormInput
                  id="original_price"
                  label="Original Price"
                  value={form.original_price}
                  onChange={(v) => update("original_price", v)}
                />
                <FormInput
                  id="second_hand_price"
                  label="Second Hand Price"
                  value={form.second_hand_price}
                  onChange={(v) => update("second_hand_price", v)}
                />
              </div>
            </Section>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-foreground">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => update("description", e.target.value)}
                rows={4}
                className="w-full rounded-lg border border-border bg-card px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary/30 resize-none"
              />
            </div>
          </div>

          <Section title="Measurements" className="grid grid-cols-3 gap-4">
            <MeasurementInput
              id="width_cm"
              label="Width (cm)"
              type="number"
              value={String(form.width_cm)}
              onChange={(v) => update("width_cm", v)}
            />
            <MeasurementInput
              id="height_cm"
              label="Height (cm)"
              type="number"
              value={String(form.height_cm)}
              onChange={(v) => update("height_cm", v)}
            />
            <MeasurementInput
              id="depth_cm"
              label="Depth (cm)"
              type="number"
              value={String(form.depth_cm)}
              onChange={(v) => update("depth_cm", v)}
            />
            <MeasurementInput
              id="start_drop_cm"
              label="Start Drop (cm)"
              type="number"
              value={String(form.start_drop_cm)}
              onChange={(v) => update("start_drop_cm", v)}
            />
            <MeasurementInput
              id="chest_bust"
              label="Chest/Bust"
              type="number"
              value={String(form.chest_bust)}
              onChange={(v) => update("chest_bust", Number(v))}
            />
            <MeasurementInput
              id="waist"
              label="Waist"
              type="number"
              value={String(form.waist)}
              onChange={(v) => update("waist", Number(v))}
            />
            <MeasurementInput
              id="hip"
              label="Hip"
              type="number"
              value={String(form.hip)}
              onChange={(v) => update("hip", Number(v))}
            />
            <MeasurementInput
              id="shoulder"
              label="Shoulder"
              type="number"
              value={String(form.shoulder)}
              onChange={(v) => update("shoulder", v)}
            />
            <MeasurementInput
              id="sleeve"
              label="Sleeve"
              type="number"
              value={String(form.sleeve)}
              onChange={(v) => update("sleeve", v)}
            />
            <MeasurementInput
              id="inseam"
              label="Inseam"
              type="number"
              value={String(form.inseam)}
              onChange={(v) => update("inseam", Number(v))}
            />
            <MeasurementInput
              id="foot_size_us"
              label="Foot Size (US)"
              type="number"
              value={String(form.foot_size_us)}
              onChange={(v) => update("foot_size_us", Number(v))}
            />
            <MeasurementInput
              id="top_length"
              label="Top Length"
              type="number"
              value={String(form.top_length)}
              onChange={(v) => update("top_length", v)}
            />
            <MeasurementInput
              id="bottom_length"
              label="Bottom Length"
              type="number"
              value={String(form.bottom_length)}
              onChange={(v) => update("bottom_length", v)}
            />
          </Section>
        </div>

        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-foreground">Images</h2>
          <div className="flex gap-2 overflow-x-auto">
            {previewUrls.map((url, index) => (
              <ImageCard key={`preview-${index}`} src={url} onRemove={() => handleRemovePreview(index)} />
            ))}
            <AddImageCard onAdd={handleAddImages} />
          </div>
        </div>

        <SubmitButton isLoading={isSaving} label="Create Product" />
      </form>
    </div>
  );
}
