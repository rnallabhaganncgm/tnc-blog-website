"use client";

import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { Share2, Expand } from "lucide-react";
import HeatMapTabs from "@/views/home-view/heatmap/heatmap-tabs";
import {
  generateCryptoData,
  type CryptoData as BaseCryptoData,
} from "@/lib/data";

/* ---------- TYPES ---------- */
interface CryptoData extends BaseCryptoData, d3.SimulationNodeDatum {
  radius: number;
  x: number;
  y: number;
}

/* ---------- COMPONENT ---------- */
export default function Heatmap() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerWidth = 55 * 16;
  const containerHeight = 40 * 16;

  const [data, setData] = useState<CryptoData[]>([]);

  /* ---------- INIT DATA ---------- */
  useEffect(() => {
    const rawData: CryptoData[] = generateCryptoData().map((d) => ({
      ...d,
      radius: 0,
      x: containerWidth / 2,
      y: containerHeight / 2,
    }));

    setData(rawData);
  }, [containerWidth, containerHeight]);

  /* ---------- D3 RENDER ---------- */
  useEffect(() => {
    if (!svgRef.current || data.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    svg.attr("width", containerWidth).attr("height", containerHeight);

    const values = data
      .map((d) => Number(d.value.replace(/[$B,]/g, "")))
      .filter((v) => !isNaN(v));

    const radiusScale = d3
      .scaleSqrt()
      .domain([d3.min(values) ?? 1, d3.max(values) ?? 100])
      .range([25, 180]);

    const nodes = data.map((d) => ({
      ...d,
      radius: radiusScale(Number(d.value.replace(/[$B,]/g, ""))),
    }));

    const simulation = d3
      .forceSimulation<CryptoData>(nodes)
      .force(
        "collision",
        d3.forceCollide<CryptoData>().radius((d) => d.radius + 2)
      )
      .force("center", d3.forceCenter(containerWidth / 2, containerHeight / 2))
      .alpha(1)
      .restart();

    const groups = svg
      .selectAll<SVGGElement, CryptoData>("g")
      .data(nodes)
      .enter()
      .append("g");

    groups
      .append("circle")
      .attr("r", (d) => d.radius)
      .attr("fill", (d) => d.color);

    groups
      .append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "-0.3em")
      .attr("fill", "#fff")
      .attr("font-weight", "bold")
      .attr("font-size", (d) => Math.max(d.radius / 4, 10))
      .text((d) => d.id.toUpperCase());

    groups
      .append("text")
      .attr("text-anchor", "middle")
      .attr("dy", "1.1em")
      .attr("fill", "#fff")
      .attr("font-size", (d) => Math.max(d.radius / 6, 8))
      .text((d) => d.value);

    simulation.on("tick", () => {
      groups.attr("transform", (d) => `translate(${d.x}, ${d.y})`);
    });

    return () => {
      simulation.stop();
    };
  }, [data, containerWidth, containerHeight]);

  /* ---------- UI ---------- */
  return (
    <div className="space-y-14">
      {/* HEADER */}
      <div className="flex items-start justify-between mt-10">
        <div className="relative">
          <h1 className="text-5xl text-[#0303031f] absolute bottom-3.5 font-black left-0">
            Heatmaps
          </h1>
          <div className="flex items-center space-x-1">
            <div className="w-2 h-5 bg-primary" />
            <h1 className="text-3xl font-medium">
              Cryptocurrency Heatmaps
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-4 text-gray-500">
          <Share2 className="w-5 h-5 cursor-pointer hover:text-black transition" />
          <Expand className="w-5 h-5 cursor-pointer hover:text-black transition" />
        </div>
      </div>

      {/* TABS */}
      <div className="space-y-3">
        <div className="w-fit">
          <HeatMapTabs />
        </div>

        {/* HEATMAP */}
        <div className="flex items-center justify-center bg-[#84d8e9] rounded-2xl border-4 border-[#B8B8B8] w-full">
          <svg
            ref={svgRef}
            className="bg-[#84D8E961] rounded-2xl w-full h-auto"
            viewBox={`0 0 ${containerWidth} ${containerHeight}`}
            preserveAspectRatio="xMidYMid meet"
          />
        </div>
      </div>
    </div>
  );
}
