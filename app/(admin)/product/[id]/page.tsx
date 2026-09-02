"use client";

import { useParams, useRouter } from "next/navigation";
import { useGetProductQuery, useUpdateProductMutation } from "@/store/api/product";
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

const statusColor: Record<string, string> = {
  active: "bg-emerald-500/20 text-emerald-400",
  sold: "bg-blue-500/20 text-blue-400",
  pending: "bg-yellow-500/20 text-yellow-400",
  expired: "bg-gray-500/20 text-gray-400",
  destroyed: "bg-red-500/20 text-red-400",
  donated: "bg-purple-500/20 text-purple-400",
  returned: "bg-orange-500/20 text-orange-400",
  bidding: "bg-cyan-500/20 text-cyan-400",
};



export default function ProductEditPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { data: product, isLoading } = useGetProductQuery(Number(id));
  const [UpdateProduct, { isLoading: isSaving }] = useUpdateProductMutation();
  const [form, setForm] = useState(() => ({
    title: product?.title ?? "",
    description: product?.description ?? "",
    status: product?.status ?? "active",
    original_price: product?.original_price ?? "",
    second_hand_price: product?.second_hand_price ?? "",
    size: product?.size ? [product.size] : [],
    condition: product?.condition ?? "",
    color: product?.color ?? "",
    width_cm: product?.width_cm ?? "",
    height_cm: product?.height_cm ?? "",
    depth_cm: product?.depth_cm ?? "",
    start_drop_cm: product?.start_drop_cm ?? "",
    chest_bust: product?.chest_bust ?? 0,
    waist: product?.waist ?? 0,
    hip: product?.hip ?? 0,
    inseam: product?.inseam ?? 0,
    foot_size_us: product?.foot_size_us ?? 0,
    top_length: product?.top_length ?? "",
    bottom_length: product?.bottom_length ?? "",
    shoulder: product?.shoulder ?? "",
    sleeve: product?.sleeve ?? "",
  }));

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
    await UpdateProduct({
      id: Number(id),
      ...form,
      size: form.size.join(","),
      width_cm: form.width_cm === "" ? null : Number(form.width_cm),
      height_cm: form.height_cm === "" ? null : Number(form.height_cm),
      depth_cm: form.depth_cm === "" ? null : Number(form.depth_cm),
      start_drop_cm: form.start_drop_cm === "" ? null : Number(form.start_drop_cm),
      top_length: form.top_length === "" ? null : Number(form.top_length),
      bottom_length: form.bottom_length === "" ? null : Number(form.bottom_length),
      shoulder: form.shoulder === "" ? null : Number(form.shoulder),
      sleeve: form.sleeve === "" ? null : Number(form.sleeve),
    }).unwrap();
    router.push("/product");
  };

  if (isLoading) {
    return (
      <div className="flex-1 p-6 flex items-center justify-center text-muted text-sm">
        Loading...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex-1 p-6 flex items-center justify-center text-muted text-sm">
        Product not found
      </div>
    );
  }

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
        <h1 className="text-lg font-semibold text-foreground">Edit Product</h1>
        <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusColor[form.status]}`}>
          {form.status}
        </span>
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
            {product.images.map((img) => (
              <ImageCard key={img.id} src={img.image} />
            ))}
            {previewUrls.map((url, index) => (
              <ImageCard key={`preview-${index}`} src={url} onRemove={() => handleRemovePreview(index)} />
            ))}
            <AddImageCard onAdd={handleAddImages} />
          </div>
          <div className="text-xs text-muted">
            Seller: {product.seller_details?.username} | Views: {product.human_view_count}
          </div>
        </div>

        <SubmitButton isLoading={isSaving} label="Save Changes" />
      </form>
    </div>
  );
}
