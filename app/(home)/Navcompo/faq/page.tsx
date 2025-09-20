"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

export default function FAQSection() {
  const [activeTab, setActiveTab] = useState("general");

  return (
    <section className="w-full px-4 sm:px-8 md:px-16 py-10">
      <h2 className="text-4xl font-bold mb-2 text-center">Frequently Asked Questions</h2>

      <div className="flex justify-center gap-6 mt-6 mb-8">
        <button
          onClick={() => setActiveTab("general")}
          className={`pb-2 text-lg font-medium ${
            activeTab === "general"
              ? "border-b-2 border-black text-black"
              : "text-gray-500 hover:text-black"
          }`}
        >
          General
        </button>
        <button
          onClick={() => setActiveTab("orders")}
          className={`pb-2 text-lg font-medium ${
            activeTab === "orders"
              ? "border-b-2 border-black text-black"
              : "text-gray-500 hover:text-black"
          }`}
        >
          Orders
        </button>
      </div>

      <div className="max-w-2xl mx-auto">
        {activeTab === "general" && (
          <Accordion type="single" collapsible className="space-y-2">
            <AccordionItem value="item-1" className="border-b pb-3">
              <AccordionTrigger className="sm:text-lg text-base font-bold justify-between hover:no-underline">
                What is this store about?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-[15px] mt-2">
                We specialize in high-quality, eco-friendly tote bags designed to
                be stylish, sustainable, and practical for everyday use.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-b pb-3">
              <AccordionTrigger className="sm:text-lg text-base font-bold justify-between hover:no-underline">
                Where do you ship?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-[15px] mt-2">
                Currently, we ship across India. International shipping will be
                coming soon — stay tuned!
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-b pb-3">
              <AccordionTrigger className="sm:text-lg text-base font-bold justify-between hover:no-underline">
                Are your tote bags eco-friendly?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-[15px] mt-2">
                Yes! All our tote bags are made from sustainable materials to
                minimize environmental impact.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}

        {activeTab === "orders" && (
          <Accordion type="single" collapsible className="space-y-2">
            <AccordionItem value="item-1" className="border-b pb-3">
              <AccordionTrigger className="sm:text-lg text-base font-bold justify-between hover:no-underline">
                How can I track my order?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-[15px] mt-2">
                After placing your order, you will receive a tracking link via
                email once your package is shipped.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border-b pb-3">
              <AccordionTrigger className="sm:text-lg text-base font-bold justify-between hover:no-underline">
                What if I need to return a product?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-[15px] mt-2">
                You can request a return within 7 days of delivery, provided the
                item is unused and in original packaging.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border-b pb-3">
              <AccordionTrigger className="sm:text-lg text-base font-bold justify-between hover:no-underline">
                Do you offer COD (Cash on Delivery)?
              </AccordionTrigger>
              <AccordionContent className="text-gray-700 text-[15px] mt-2">
                Yes, we currently support COD across most major cities in India.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        )}
      </div>

      <div className="text-center mt-8">
        <p className="text-lg font-medium text-gray-700 mb-7">
          Still have questions? Reach out to us, and we'll be happy to help you!
        </p>
        <Link
          href="/contact"
          className="inline-block px-6 py-3 bg-orange-500 text-white rounded-xl font-semibold hover:bg-orange-600 transition"
        >
          Contact Us
        </Link>
      </div>
    </section>
  );
}
