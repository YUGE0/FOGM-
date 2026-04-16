/* eslint-disable react/prop-types */
import { useState, useEffect, useRef } from "react";
import * as d3 from "d3";
import "../pages/CryptoBubbles.css";
import SparklineChart from "../components/SparklineChart";

function formatCurrencyValue(value) {
  return Number.isFinite(value)
    ? `$${value.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`
    : "-";
}

function formatVolumeValue(value) {
  return Number.isFinite(value) ? `$${value.toLocaleString("en-US")}` : "-";
}

function buildSparklineData(coin) {
  if (!coin) {
    return [];
  }

  const chartSource = Array.isArray(coin.chart) && coin.chart.length > 0
    ? coin.chart
    : Array.isArray(coin.timestamps) && Array.isArray(coin.closes)
      ? coin.timestamps.map((time, index) => ({
          time,
          price: coin.closes[index],
        }))
      : [];

  return chartSource
    .map((point) => {
      if (!point || typeof point !== "object") {
        return null;
      }

      const timestamp = Number(point.time);
      const price = Number(point.price ?? point.value ?? point.close ?? point.y);

      if (!Number.isFinite(timestamp) || !Number.isFinite(price)) {
        return null;
      }

      return {
        x: Math.trunc(timestamp) * 1000,
        y: price,
      };
    })
    .filter(Boolean)
    .sort((left, right) => left.x - right.x);
}

const CryptoBubbles = ({ height, width, data, timeRange }) => {
  const svgRef = useRef(null);
  const animationFrameRef = useRef(null);

  const [tooltipData, setTooltipData] = useState({
    visible: false,
    x: 0,
    y: 0,
    coinId: null,
  });

  const dimensionsRef = useRef({ width, height });

  useEffect(() => {
    if (!data.length || !svgRef.current || width <= 0 || height <= 0) return;

    dimensionsRef.current = { width, height };

    const svg = d3.select(svgRef.current);

    const { width: currentWidth, height: currentHeight } =
      dimensionsRef.current;

    data.forEach((d) => {
      if (d.x == null) d.x = Math.random() * width;
      if (d.y == null) d.y = Math.random() * height;
      if (d.vx == null) d.vx = (Math.random() - 0.5) * 2;
      if (d.vy == null) d.vy = (Math.random() - 0.5) * 2;

      if (d.driftX == null) {
        d.driftX = (Math.random() - 0.5) * 0.003;
        d.driftY = (Math.random() - 0.5) * 0.003;
      }
    });

    function animate() {
      const damping = 0.985;
      const jitter = 0.035;
      const maxSpeed = 2.5;
      const driftStrength = 0.002;

      const driftX = (Math.random() - 0.5) * driftStrength;
      const driftY = (Math.random() - 0.5) * driftStrength;

      data.forEach((d) => {
        if (d.isDragging) return;
        const r = radiusScale(Math.abs(d.price_change || 0));

        // Independent motion (Brownian)
        d.vx += (Math.random() - 0.5) * jitter;
        d.vy += (Math.random() - 0.5) * jitter;

        // Friction
        d.vx *= damping;
        d.vy *= damping;

        d.vx += driftX;
        d.vy += driftY;

        // Speed cap
        d.vx = Math.max(-maxSpeed, Math.min(maxSpeed, d.vx));
        d.vy = Math.max(-maxSpeed, Math.min(maxSpeed, d.vy));

        // Position update (ONCE)
        d.x += d.vx;
        d.y += d.vy;

        // Wall bounce
        if (d.x - r < 0) {
          d.x = r;
          d.vx *= -0.8;
        } else if (d.x + r > width) {
          d.x = width - r;
          d.vx *= -0.8;
        }

        if (d.y - r < 0) {
          d.y = r;
          d.vy *= -0.8;
        } else if (d.y + r > height) {
          d.y = height - r;
          d.vy *= -0.8;
        }
      });

      // Collision resolution
      for (let i = 0; i < data.length; i++) {
        for (let j = i + 1; j < data.length; j++) {
          const a = data[i];
          const b = data[j];

          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.sqrt(dx * dx + dy * dy) || 0.0001;

          const rA = radiusScale(Math.abs(a.price_change || 0));
          const rB = radiusScale(Math.abs(b.price_change || 0));
          const minDist = rA + rB + 2;

          if (dist < minDist) {
            const nx = dx / dist;
            const ny = dy / dist;

            // 1️⃣ POSITION CORRECTION (this prevents overlap)
            const overlap = minDist - dist;
            const separation = overlap * 0.5;

            if (!a.isDragging) {
              a.x -= nx * separation;
              a.y -= ny * separation;
            }
            if (!b.isDragging) {
              b.x += nx * separation;
              b.y += ny * separation;
            }

            // 2️⃣ VELOCITY TRANSFER (this creates ripple)
            const impulse = overlap * 0.04;

            a.vx -= nx * impulse;
            a.vy -= ny * impulse;
            b.vx += nx * impulse;
            b.vy += ny * impulse;
          }
        }
      }

      d3.select(svgRef.current)
        .selectAll(".node")
        .attr("transform", (d) => `translate(${d.x}, ${d.y})`);

      animationFrameRef.current = requestAnimationFrame(animate);
    }

    svg.selectAll("defs").remove();
    const defs = svg.append("defs");

    // Green gradient
    const greenGradient = defs
      .append("radialGradient")
      .attr("id", "greenGradient")
      .attr("cx", "50%")
      .attr("cy", "50%");

    greenGradient
      .append("stop")
      .attr("offset", "0%")
      .attr("stop-color", "rgba(7,19,7,1)");

    greenGradient
      .append("stop")
      .attr("offset", "75%")
      .attr("stop-color", "rgba(29,62,29,0.4)");

    greenGradient
      .append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "rgba(9,234,6,1)");

    // Red gradient
    const redGradient = defs
      .append("radialGradient")
      .attr("id", "redGradient")
      .attr("cx", "50%")
      .attr("cy", "50%");

    redGradient
      .append("stop")
      .attr("offset", "0%")
      .attr("stop-color", "rgba(19,9,7, 1)");

    redGradient
      .append("stop")
      .attr("offset", "75%")
      .attr("stop-color", "rgba(61,29,28, 0.4)");

    redGradient
      .append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "rgba(207,51,29,1)");

    data.forEach((d) => {
      const change = Math.abs(d.price_change || 0);
      const blur = Math.min(12, 2 + change * 0.5); // adjust glow intensity

      const glow = defs
        .append("filter")
        .attr("id", `glow-${d.id}`)
        .attr("x", "-50%")
        .attr("y", "-50%")
        .attr("width", "200%")
        .attr("height", "200%");

      glow
        .append("feGaussianBlur")
        .attr("in", "SourceGraphic")
        .attr("stdDeviation", blur)
        .attr("result", "blur");

      glow.append("feMerge").html(`
          <feMergeNode in="blur"/>
          <feMergeNode in="SourceGraphic"/>
        `);
    });

    svg
      .attr("viewBox", [0, 0, currentWidth, currentHeight])
      .attr("preserveAspectRatio", "xMidYMid meet");

    // 1. Determine base radius
    let baseMinRadius = 25;
    let baseMaxRadius = 100;

    if (currentWidth <= 600) {
      baseMinRadius = 10;
      baseMaxRadius = 30;
    } else if (currentWidth <= 1024) {
      baseMinRadius = 15;
      baseMaxRadius = 70;
    } else if (currentWidth <= 1536) {
      baseMinRadius = 25;
      baseMaxRadius = 85;
    } else if (currentWidth <= 1920) {
      baseMinRadius = 35;
      baseMaxRadius = 110;
    } else {
      baseMinRadius = 50;
      baseMaxRadius = 150;
    }

    // 2. Calculate price changes
    const priceChanges = data.map((d) => Math.abs(d.price_change || 0));

    // 3. Count high price change entries
    const highChangeCount = priceChanges.filter(
      (change) => change >= 10,
    ).length;
    const highChangeRatio = highChangeCount / data.length;

    // 4. Adjust radius scale based on market activity
    let volatilityFactor;
    if (highChangeRatio < 0.3) {
      volatilityFactor = 1.3; // more volatility → bigger bubbles
    } else if (highChangeRatio < 0.6) {
      volatilityFactor = 1.0;
    } else {
      volatilityFactor = 0.7; // less volatility → smaller bubbles
    }

    const minRadius = baseMinRadius * volatilityFactor;
    const maxRadius = baseMaxRadius * volatilityFactor;

    // 5. Set domain based only on fixed range or timeRange
    let domainMax;
    if (timeRange === "1d") domainMax = 0.5;
    else if (timeRange === "1w") domainMax = 0.5;
    else if (timeRange === "month") domainMax = 70;
    else if (timeRange === "1y") domainMax = 120;
    else domainMax = 1;

    domainMax = Math.max(domainMax, 5);

    // 6. Create the scale
    const radiusScale = d3
      .scaleSqrt()
      .exponent(1.3)
      .domain([0, domainMax])
      .range([minRadius, maxRadius])
      .clamp(true);

    const node = svg
      .selectAll(".node")
      .data(data, (d) => d.id)
      .join(
        (enter) => {
          const g = enter.append("g").attr("class", "node");

          g.append("circle")
            .attr("r", (d) => {
              const base = radiusScale(Math.abs(d.price_change || 0));
              return Math.abs(d.price_change) <= 0.01
                ? base * 0.7
                : base * 1.15;
            })
            .style("fill", (d) =>
              d.price_change >= 0 ? "url(#greenGradient)" : "url(#redGradient)",
            )

            .style("stroke", (d) => {
              const change = Math.abs(d.price_change || 0);
              const isGainer = d.price_change >= 0;

              if (change < 1) return isGainer ? "#234F23" : "#4A1E1E";
              if (change < 5) return isGainer ? "#379E3C" : "#ad3333";
              if (change < 10) return isGainer ? "#4CA94E" : "#f00f0f";
              return isGainer ? "#00FF00" : "#FF0000";
            });

          g.append("image")
            .attr("href", (d) => d.image)
            .attr("xlink:href", (d) => d.image)
            .attr("width", (d) =>
              radiusScale(Math.abs(d.price_change / 2 || 0)),
            )
            .attr("height", (d) =>
              radiusScale(Math.abs(d.price_change / 2 || 0)),
            )
            .attr("class", (d) => {
              return Math.abs(d.price_change) <= 0.1
                ? "bubble-logo center"
                : "bubble-logo top";
            })
            // .attr("clip-path", "circle()")
            .attr("clip-path", (d) => {
              const isDualFlag = d.image.includes("USD"); // Or any identifier you use
              return isDualFlag ? "circle(100%)" : "circle()";
            })

            .on("error", function (_, d) {
              d3.select(this)
                .attr("href", d.imageFallback || d.image)
                .attr("xlink:href", d.imageFallback || d.image);
            })
            .style("pointer-events", "none");

          // SYMBOL — only if price_change > ±1%
          g.append("text")
            .attr("class", "symbol")
            .attr("text-anchor", "middle")
            .attr("dy", "1em")
            .style("fill", "#fff")
            .style("font-weight", "bold")
            .style(
              "font-size",
              (d) =>
                `${Math.min(
                  radiusScale(Math.abs(d.price_change || 0)) / 3.2,
                  15,
                )}px`,
            )
            .style("pointer-events", "none")
            .text((d) => d.symbol?.toUpperCase())
            .style("display", (d) =>
              Math.abs(d.price_change) <= 0.1 ? "none" : "block",
            );

          // ALWAYS SHOW % CHANGE
          g.append("text")
            .attr("class", "change")
            .attr("text-anchor", "middle")
            .attr("dy", "4em")
            .style("fill", "#fff")
            .style(
              "font-size",
              (d) =>
                `${Math.min(
                  radiusScale(Math.abs(d.price_change || 0)) / 4,
                  16,
                )}px`,
            )
            .style("pointer-events", "none")
            .text((d) => {
              const change = d.price_change;
              return change !== undefined && change !== null
                ? `${change.toFixed(2)}%`
                : "–";
            });

          // PRICE
          g.append("text")
            .attr("class", "price")
            .attr("text-anchor", "middle")
            .attr("dy", "2.7em")
            .style("fill", "#fff")
            .style(
              "font-size",
              (d) =>
                `${Math.min(
                  radiusScale(Math.abs(d.price_change || 0)) / 4,
                  16,
                )}px`,
            )
            .style("pointer-events", "none")
            .text((d) => {
              const change = d.price;
              return change !== undefined && change !== null
                ? `$${change.toFixed(2)}`
                : "–";
            });

          return g;
        },
        (update) => {
          update
            .select("circle")
            .transition()
            .duration(500)
            .attr("r", (d) => {
              const base = radiusScale(Math.abs(d.price_change || 0));
              return Math.abs(d.price_change) <= 0.1 ? base * 0.7 : base * 1.15;
            })
            .style("stroke", (d) => {
              const change = Math.abs(d.price_change || 0);
              const isGainer = d.price_change >= 0;

              if (change < 1) return isGainer ? "#234F23" : "#4A1E1E";
              if (change < 5) return isGainer ? "#379E3C" : "#ad3333";
              if (change < 10) return isGainer ? "#4CA94E" : "#f00f0f";
              return isGainer ? "#00FF00" : "#FF0000";
            })
            .style("fill", (d) =>
              d.price_change >= 0 ? "url(#greenGradient)" : "url(#redGradient)",
            );

          update.select("text.symbol").text((d) => d.symbol?.toUpperCase());

          update.select("text.price").text((d) => {
            const price = d.price;
            return Number.isFinite(price)
              ? `$${price.toFixed(2)}`
              : "â€“";
          });

          update.select("text.change").text((d) => {
            const change = d.price_change;
            return Number.isFinite(change)
              ? `${change.toFixed(2)}%`
              : "–";
          });

          update
            .select("image")
            .transition()
            .duration(500)
            .attr("href", (d) => d.image)
            .attr("xlink:href", (d) => d.image)
            .attr("width", (d) =>
              radiusScale(Math.abs(d.price_change / 2 || 0)),
            )
            .attr("height", (d) =>
              radiusScale(Math.abs(d.price_change / 2 || 0)),
            );

          return update;
        },
        (exit) => exit.remove(),
      );
    const drag = d3
      .drag()
      .on("start", (event, d) => {
        d.isDragging = true;
        d.vx = 0;
        d.vy = 0;
      })
      .on("drag", (event, d) => {
        const r = radiusScale(Math.abs(d.price_change || 0));

        d.x = Math.max(r, Math.min(currentWidth - r, event.x));

        d.y = Math.max(r, Math.min(currentHeight - r, event.y));
      })
      .on("end", (event, d) => {
        d.isDragging = false;

        // Optional inertial release (feels natural)
        d.vx = (Math.random() - 0.5) * 1.2;
        d.vy = (Math.random() - 0.5) * 1.2;
      });

    node.call(drag);
    node.on("click", async (event, d) => {
      event.stopPropagation();

      d3.select(event.currentTarget).select("circle").classed("blink", true);
      const svg = d3.select(svgRef.current);
      svg.selectAll("circle").classed("blink", false);
      d3.select(event.currentTarget).select("circle").classed("blink", true);

      const coin = data.find((c) => c.id === d.id);

      setTooltipData({
        visible: true,
        x: event.pageX,
        y: event.pageY - 100,
        coinId: coin.id,
      });
    });

    svg.on("click", (event) => {
      const [cx, cy] = d3.pointer(event);
      const radius = 220;
      const strength = 1.2;

      data.forEach((d) => {
        const dx = d.x - cx;
        const dy = d.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 0 && dist < radius) {
          const force = (1 - dist / radius) * strength;
          d.vx += (dx / dist) * force;
          d.vy += (dy / dist) * force;
        }
      });
    });

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      svg.on("click", null);
      node.on(".drag", null);
      node.on("click", null);
    };
  }, [data, width, height, timeRange]);

  useEffect(() => {
    const handleClickOutside = () => {
      setTooltipData((previous) => ({ ...previous, visible: false }));
      // Remove blinking effect from all bubbles
      d3.select(svgRef.current).selectAll("circle").classed("blink", false);
    };
    if (tooltipData.visible)
      window.addEventListener("click", handleClickOutside);
    return () => window.removeEventListener("click", handleClickOutside);
  }, [tooltipData.visible]);

  useEffect(() => {
    dimensionsRef.current = { width, height };

    const handleResize = () => {
      const { width: currentWidth, height: currentHeight } =
        dimensionsRef.current;

      // if (!svgRef.current) return;
      d3.select(svgRef.current)
        .attr("viewBox", [0, 0, currentWidth, currentHeight])
        .attr("preserveAspectRatio", "xMidYMid meet");

      // Restart simulation with new dimensions
      // if (simulationRef.current) {
      //   // data.forEach((d) => {
      //   //   d.vx = data.forEach(Math.random() - 0.5) * 2;
      //   //   d.vy = data.forEach(Math.random() - 0.5) * 2;
      //   // });

      //   // simulationRef.current.alpha(0.6).restart();
      //   simulationRef.current
      //     .force("x", d3.forceX(currentWidth / 2).strength(0.02))
      //     .force("y", d3.forceY(currentHeight / 2).strength(0.02))
      //     .alphaTarget(0.3)
      //     .restart();
      // }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [height, width]);

  return (
    <div className="bg-[#030B20] relative">
      <svg ref={svgRef} className="bubbles-canvas w-full" />

      {tooltipData.visible &&
        tooltipData.coinId &&
        (() => {
          const currentCoin = data.find((c) => c.id === tooltipData.coinId);
          if (!currentCoin) return null;

          const sparklineData = buildSparklineData(currentCoin);
/*
              x: t * 1000, // convert seconds → milliseconds
*/
          const hasSparklineData = sparklineData.length > 0;
          const sparklineColor =
            currentCoin.price_change >= 0 ? "#00FF00" : "#FF4444";

          return (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute z-50 bg-[#1a1c1f] text-white shadow-2xl rounded-2xl p-6 max-w-lg w-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-all fade-slide-in"
            >
              <div className="flex justify-between items-center mb-4">
                <div className="relative flex items-center justify-between gap-3">
                  <div className="relative w-12 h-12">
                    <img
                      src={currentCoin.image}
                      alt={currentCoin.image}
                      className="w-12 h-12  absolute top-0 left-0"
                      onError={(event) => {
                        event.currentTarget.src =
                          currentCoin.imageFallback || currentCoin.image;
                      }}
                    />
                  </div>
                  <div className="text-lg font-bold flex">
                    {currentCoin.fullName || currentCoin.symbol}
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setTooltipData((previous) => ({
                      ...previous,
                      visible: false,
                    }));
                    d3.select(svgRef.current)
                      .selectAll("circle")
                      .classed("blink", false);
                  }}
                  className="text-gray-400 hover:text-red-500 text-xl cursor-pointer"
                >
                  ×
                </button>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                <div>
                  <p className="text-gray-400">Price</p>
                  <p className="font-semibold">
                    {formatCurrencyValue(currentCoin.price)}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400">Volume</p>
                  <p className="font-semibold">
                    {formatVolumeValue(currentCoin.volume)}
                  </p>
                </div>
              </div>
              <div className="text-sm mb-3">
                <p className="text-gray-400">Change</p>
                <p
                  className={`font-semibold ${
                    currentCoin.price_change >= 0
                      ? "text-green-400"
                      : "text-red-400"
                  }`}
                >
                  {typeof currentCoin.price_change === "number"
                    ? `${currentCoin.price_change.toFixed(2)}%`
                    : "–"}
                </p>
              </div>
              {hasSparklineData ? (
                <SparklineChart data={sparklineData} color={sparklineColor} />
              ) : (
                <div className="flex h-[250px] items-center justify-center rounded-xl border border-white/10 bg-white/5 text-sm text-gray-400">
                  No chart data available
                </div>
              )}
              <div className="flex gap-5 text-sm">
                <p>
                  Day Low :{" "}
                  <span className="text-red-400">
                    {formatCurrencyValue(currentCoin.dayLow)}
                  </span>{" "}
                </p>
                <p>
                  Day High :{" "}
                  <span className="text-green-400">
                    {formatCurrencyValue(currentCoin.dayHigh)}
                  </span>{" "}
                </p>
              </div>
            </div>
          );
        })()}
    </div>
  );
};

export default CryptoBubbles;
