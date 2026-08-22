import statistics
import sys
import time
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))

from backend.rag.harness import run_rag_harness

TEST_QUERIES = [
    "मेनहाटन प्रोजेक्ट की सफलता का तात्कालिक प्रभाव क्या था?",
    "विलियम्स सिंड्रोम का पता कैसे लगाया जा सकता है?",
    "द्विध्रुवी दवा की एक खुराक छोड़ने पर क्या होता है?",
    "क्या पेरेस्थीसिया दाद की तरह होता है?",
    "जेम्सटाउन किस चैनल पर है?",
    "औसत मजदूरी की परिभाषा क्या है?",
    "एक रचनात्मक रणनीतिकार क्या होता है?",
    "फ्लोएम पौधों में क्या काम करता है?",
    "सामाजिक सुरक्षा लाभ किसे मिलते हैं?",
    "हम किस सदी में रहते हैं?",
]


def run_single_query(query):
    start = time.perf_counter()
    timings = {}
    for event in run_rag_harness(query):
        if event["type"] == "done":
            timings = event["timings"]
    timings["wall_ms"] = round((time.perf_counter() - start) * 1000, 2)
    return timings


def percentile(values, pct):
    if not values:
        return 0
    sorted_values = sorted(values)
    index = min(int(len(sorted_values) * pct / 100), len(sorted_values) - 1)
    return sorted_values[index]


def print_report(label, values):
    print(f"\n{label}")
    print(f"  P50:  {percentile(values, 50):.2f} ms")
    print(f"  P70:  {percentile(values, 70):.2f} ms")
    print(f"  P100: {percentile(values, 100):.2f} ms")
    print(f"  mean: {statistics.mean(values):.2f} ms")


def main():
    results = []
    for query in TEST_QUERIES:
        print(f"Running: {query}")
        timings = run_single_query(query)
        print(f"  -> {timings}")
        results.append(timings)

    retrieval_values = [r["retrieval_ms"] for r in results if "retrieval_ms" in r]
    generation_values = [r["generation_ms"] for r in results if "generation_ms" in r]
    total_values = [r["wall_ms"] for r in results if "wall_ms" in r]

    if retrieval_values:
        print_report("Retrieval latency", retrieval_values)
    if generation_values:
        print_report("Generation latency", generation_values)
    if total_values:
        print_report("End-to-end latency", total_values)


if __name__ == "__main__":
    main()
