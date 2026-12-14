"use strict";
/* ================= paperfly Solved =================
   Worked-through model answers, one card per question part, in the
   desk as a third tab beside QP and MS and as a Solved button beside
   QP/MS in the paper rows. Answers are paperfly's own explanations,
   written from the official mark scheme and simplified to one point
   per mark — never copied from another site.

   Coverage grows in batches: SOLVED_INDEX lists every paper that has
   Solved content (the button/tab only appears for those). All subject
   data ships inside this one bundle (the artifact export only inlines
   files referenced from index.html, so separate data files would 404
   on the deployed site). Each subject's cards sit in a lazy loader
   function at the bottom of this file and are only parsed/executed
   when that subject's Solved paper is opened or hovered.
   To add a paper: add its key here and its entry to the subject's
   loader at the bottom. */
const SOLVED_INDEX={
 /* Cambridge IGCSE · May/June 2026 · variant 2 */
 "0580|2026|May/June|2|2":1,"0580|2026|May/June|4|2":1,
 "0500|2026|May/June|1|2":1,"0500|2026|May/June|2|2":1,
 "0625|2026|May/June|2|2":1,"0625|2026|May/June|4|2":1,
 "0620|2026|May/June|2|2":1,"0620|2026|May/June|4|2":1,
 "0610|2026|May/June|2|2":1,"0610|2026|May/June|4|2":1,
 "0417|2026|May/June|1|2":1,
 "0478|2026|May/June|1|2":1,"0478|2026|May/June|2|2":1,
 "0450|2026|May/June|1|2":1,"0450|2026|May/June|2|2":1,
 "0455|2026|May/June|1|2":1,"0455|2026|May/June|2|2":1,
 "0452|2026|May/June|1|2":1,"0452|2026|May/June|2|2":1,
 /* Cambridge IGCSE (9-1) · May/June 2026 · variant 2 — the (9-1)
    papers carry the same questions and mark schemes as their A*-G
    equivalents (verified paper by paper), so they share the cards;
    Co-ordinated Sciences 0973 has its own cards below. */
 "0980|2026|May/June|2|2":1,"0980|2026|May/June|4|2":1,
 "0990|2026|May/June|1|2":1,"0990|2026|May/June|2|2":1,
 "0972|2026|May/June|2|2":1,"0972|2026|May/June|4|2":1,
 "0971|2026|May/June|2|2":1,"0971|2026|May/June|4|2":1,
 "0970|2026|May/June|2|2":1,"0970|2026|May/June|4|2":1,
 "0973|2026|May/June|2|2":1,"0973|2026|May/June|4|2":1
};
const SOLVED_DATA={};
const SOLVED_LOADERS={};
const SOLVED_LOADED={};
/* Question screenshots: for every card, the region(s) of the real
   question paper to crop — [page, top, bottom] as fractions of page
   height, aligned by index with the paper's cards. Mapped from the
   May/June 2026 variant 2 papers themselves (question/part markers,
   stems and figures included), rendered live from the QP PDF with
   PDF.js so the card shows the printed question exactly as set. */
const SOLVED_CROPS={
"0417|2026|May/June|1|2":[[[2,0.071,0.381]],[[2,0.383,0.608]],[[3,0.099,0.503]],[[3,0.505,0.63]],[[3,0.632,0.922]],[[3,0.632,0.677],[4,0.071,0.21]],[[3,0.632,0.677],[4,0.213,0.493]],[[4,0.527,0.782]],[[5,0.071,0.318]],[[5,0.32,0.756]],[[5,0.79,0.922]],[[6,0.071,0.518]],[[6,0.521,0.922]],[[7,0.071,0.333]],[[7,0.335,0.602]],[[7,0.335,0.38],[7,0.604,0.922]],[[8,0.099,0.164]],[[8,0.166,0.31]],[[8,0.312,0.782]],[[9,0.071,0.351]],[[9,0.071,0.112],[9,0.353,0.572]],[[9,0.606,0.922]],[[10,0.071,0.348]],[[10,0.35,0.481]]],
"0450|2026|May/June|1|2":[[[2,0.071,0.304]],[[2,0.071,0.143],[2,0.306,0.481]],[[2,0.071,0.143],[2,0.484,0.8]],[[2,0.071,0.143],[3,0.071,0.489]],[[2,0.071,0.143],[3,0.492,0.922]],[[4,0.071,0.303]],[[4,0.071,0.143],[4,0.306,0.463]],[[4,0.071,0.143],[4,0.465,0.782]],[[4,0.071,0.143],[5,0.071,0.488]],[[4,0.071,0.143],[5,0.491,0.922]],[[6,0.071,0.489]],[[6,0.071,0.329],[6,0.491,0.685]],[[6,0.071,0.329],[7,0.071,0.365]],[[6,0.071,0.329],[7,0.367,0.922]],[[6,0.071,0.329],[8,0.071,0.505]],[[9,0.071,0.321]],[[9,0.071,0.161],[9,0.323,0.498]],[[9,0.071,0.161],[9,0.5,0.922]],[[9,0.071,0.161],[10,0.071,0.488]],[[9,0.071,0.161],[10,0.491,0.922]]],
"0450|2026|May/June|2|2":[[[2,0.071,0.629]],[[3,0.071,0.922]],[[4,0.071,0.629]],[[5,0.071,0.922]],[[6,0.071,0.629]],[[7,0.071,0.922]],[[8,0.071,0.629]],[[9,0.071,0.922]]],
"0452|2026|May/June|1|2":[[[2,0.071,0.221]],[[2,0.224,0.577]],[[2,0.579,0.753]],[[3,0.071,0.269]],[[3,0.271,0.488]],[[3,0.49,0.643]],[[3,0.645,0.802]],[[4,0.071,0.525]],[[4,0.527,0.726]],[[5,0.071,0.301]],[[5,0.303,0.504]],[[5,0.507,0.861]],[[6,0.071,0.221]],[[6,0.224,0.479]],[[6,0.482,0.666]],[[6,0.668,0.904]],[[7,0.071,0.253]],[[7,0.256,0.62]],[[7,0.623,0.881]],[[8,0.071,0.325]],[[8,0.328,0.583]],[[8,0.585,0.852]],[[9,0.071,0.25]],[[9,0.252,0.602]],[[9,0.605,0.809]],[[10,0.071,0.253]],[[10,0.256,0.434]],[[10,0.437,0.684]],[[10,0.686,0.846]],[[11,0.071,0.372]],[[11,0.374,0.612]],[[11,0.614,0.77]],[[12,0.071,0.394]],[[12,0.396,0.58]],[[12,0.582,0.922]]],
"0452|2026|May/June|2|2":[[[2,0.071,0.642]],[[2,0.071,0.316],[2,0.644,0.912],[3,0.071,0.359]],[[2,0.071,0.316],[3,0.361,0.922]],[[2,0.071,0.316],[4,0.071,0.235]],[[2,0.071,0.316],[4,0.238,0.876]],[[6,0.071,0.722],[7,0.097,0.922]],[[6,0.071,0.722],[8,0.071,0.624]],[[6,0.071,0.722],[8,0.626,0.801],[9,0.071,0.922]],[[10,0.071,0.881]],[[10,0.071,0.174],[11,0.071,0.143]],[[10,0.071,0.174],[11,0.145,0.491]],[[10,0.071,0.174],[11,0.494,0.922]],[[12,0.071,0.892]],[[12,0.071,0.637],[13,0.071,0.922]],[[12,0.071,0.637],[14,0.071,0.459],[15,0.071,0.158]],[[12,0.071,0.637],[15,0.161,0.922]],[[16,0.071,0.783],[17,0.071,0.335]],[[16,0.071,0.483],[17,0.337,0.922]],[[16,0.071,0.483],[18,0.071,0.642],[19,0.071,0.158]],[[16,0.071,0.483],[19,0.161,0.606]]],
"0455|2026|May/June|1|2":[[[2,0.071,0.221]],[[2,0.224,0.376]],[[2,0.378,0.812]],[[3,0.071,0.221]],[[3,0.224,0.61]],[[4,0.071,0.464]],[[4,0.467,0.59]],[[4,0.593,0.749]],[[5,0.071,0.523]],[[5,0.525,0.729]],[[6,0.071,0.358]],[[6,0.36,0.544]],[[6,0.546,0.827]],[[7,0.071,0.369]],[[7,0.372,0.643]],[[7,0.645,0.802]],[[8,0.071,0.221]],[[8,0.224,0.408]],[[8,0.41,0.61]],[[8,0.613,0.769]],[[9,0.071,0.253]],[[9,0.256,0.564]],[[9,0.566,0.826]],[[10,0.071,0.358]],[[10,0.36,0.513]],[[10,0.515,0.667]],[[10,0.67,0.826]],[[11,0.071,0.221]],[[11,0.224,0.376]],[[11,0.378,0.568]]],
"0455|2026|May/June|2|2":[[[3,0.191,0.235]],[[3,0.237,0.281]],[[3,0.283,0.327]],[[3,0.33,0.374]],[[3,0.376,0.435]],[[3,0.438,0.497]],[[3,0.499,0.559]],[[3,0.561,0.614],[4,0.071,0.173]],[[4,0.175,0.312]],[[4,0.175,0.266],[4,0.314,0.358]],[[4,0.175,0.266],[4,0.361,0.404]],[[4,0.175,0.266],[4,0.407,0.466]],[[4,0.469,0.59]],[[4,0.469,0.543],[4,0.592,0.636]],[[4,0.469,0.543],[4,0.638,0.682]],[[4,0.469,0.543],[4,0.685,0.737]],[[5,0.071,0.204]],[[5,0.071,0.157],[5,0.206,0.25]],[[5,0.071,0.157],[5,0.252,0.296]],[[5,0.071,0.157],[5,0.299,0.343]],[[5,0.345,0.482]],[[5,0.345,0.435],[5,0.484,0.528]],[[5,0.345,0.435],[5,0.53,0.574]],[[5,0.345,0.435],[5,0.577,0.629]]],
"0478|2026|May/June|1|2":[[[2,0.071,0.341]],[[2,0.071,0.112],[2,0.343,0.449]],[[2,0.071,0.112],[2,0.452,0.709]],[[2,0.071,0.112],[2,0.452,0.496],[2,0.712,0.809]],[[2,0.071,0.112],[2,0.452,0.496],[3,0.071,0.313]],[[2,0.071,0.112],[3,0.315,0.922]],[[4,0.099,0.205]],[[4,0.207,0.374]],[[4,0.377,0.637]],[[4,0.639,0.845]],[[5,0.071,0.341]],[[5,0.071,0.112],[5,0.343,0.619]],[[5,0.071,0.112],[5,0.621,0.922]],[[5,0.071,0.112],[6,0.071,0.335]],[[5,0.071,0.112],[6,0.338,0.544]],[[5,0.071,0.112],[6,0.338,0.41],[6,0.547,0.77]],[[5,0.071,0.112],[6,0.802,0.922]],[[5,0.071,0.112],[7,0.071,0.189]],[[5,0.071,0.112],[7,0.222,0.405]],[[5,0.071,0.112],[7,0.408,0.513]],[[5,0.071,0.112],[7,0.516,0.922]],[[8,0.071,0.382]],[[8,0.071,0.112],[8,0.384,0.583]],[[8,0.071,0.112],[8,0.384,0.428],[8,0.585,0.714]],[[8,0.071,0.112],[9,0.099,0.158]],[[8,0.071,0.112],[9,0.161,0.251]],[[8,0.071,0.112],[9,0.253,0.922]],[[10,0.099,0.839]],[[11,0.071,0.922]],[[12,0.071,0.421]],[[12,0.071,0.189],[12,0.423,0.768]],[[12,0.071,0.189],[13,0.099,0.205]],[[12,0.071,0.189],[13,0.207,0.922]],[[14,0.099,0.205]],[[14,0.207,0.328]],[[14,0.33,0.405]],[[14,0.408,0.606]],[[14,0.608,0.922]]],
"0478|2026|May/June|2|2":[[[2,0.071,0.282]],[[2,0.284,0.483]],[[2,0.516,0.576]],[[2,0.578,0.668]],[[2,0.671,0.922]],[[3,0.071,0.922]],[[4,0.071,0.552]],[[6,0.071,0.807]],[[6,0.071,0.374],[6,0.809,0.891]],[[6,0.071,0.374],[7,0.071,0.922]],[[9,0.071,0.842]],[[9,0.844,0.922]],[[10,0.071,0.174]],[[10,0.176,0.521]],[[11,0.071,0.531]],[[11,0.071,0.127],[11,0.533,0.922]],[[12,0.071,0.566]],[[12,0.568,0.736]],[[12,0.738,0.913]],[[14,0.071,0.922]]],
"0500|2026|May/June|1|2":[[[2,0.13,0.205]],[[2,0.238,0.297]],[[2,0.3,0.374]],[[2,0.377,0.529]],[[2,0.562,0.683]],[[2,0.686,0.83]],[[3,0.071,0.922]],[[4,0.114,0.922],[5,0.071,0.922]],[[6,0.145,0.251]],[[6,0.145,0.189],[6,0.253,0.313]],[[6,0.145,0.189],[6,0.315,0.374]],[[6,0.145,0.189],[6,0.377,0.467]],[[6,0.469,0.606]],[[6,0.469,0.575],[6,0.608,0.637]],[[6,0.469,0.575],[6,0.639,0.691]],[[7,0.071,0.922]],[[8,0.071,0.922],[9,0.071,0.922]],[[10,0.114,0.922],[11,0.071,0.884]]],
"0500|2026|May/June|2|2":[[[2,0.129,0.922],[3,0.071,0.922],[4,0.071,0.907],[6,0.071,0.282]],[[6,0.284,0.614]]],
"0580|2026|May/June|2|2":[[[3,0.098,0.557]],[[3,0.098,0.48],[3,0.56,0.635]],[[3,0.098,0.48],[3,0.637,0.681]],[[3,0.098,0.48],[3,0.683,0.922]],[[4,0.071,0.481]],[[4,0.071,0.135],[4,0.483,0.66]],[[4,0.662,0.834]],[[5,0.076,0.232]],[[5,0.235,0.695],[5,0.728,0.757]],[[5,0.235,0.695],[5,0.759,0.803]],[[5,0.235,0.695],[5,0.805,0.922]],[[6,0.103,0.279]],[[6,0.281,0.518]],[[6,0.521,0.667]],[[6,0.669,0.883]],[[7,0.071,0.208]],[[7,0.211,0.372]],[[7,0.374,0.517]],[[7,0.52,0.74]],[[7,0.743,0.922]],[[8,0.071,0.597]],[[8,0.071,0.474],[8,0.6,0.76]],[[9,0.071,0.29]],[[9,0.292,0.496]],[[9,0.499,0.922]],[[10,0.071,0.863]],[[11,0.072,0.32]],[[11,0.322,0.576]],[[11,0.579,0.922]],[[12,0.071,0.501]],[[12,0.071,0.154],[12,0.503,0.904]],[[13,0.071,0.327]],[[13,0.33,0.603]],[[13,0.606,0.808]],[[13,0.81,0.922]],[[14,0.071,0.313],[14,0.346,0.474]],[[14,0.071,0.313],[14,0.476,0.605]],[[14,0.071,0.313],[14,0.608,0.922]],[[15,0.101,0.33]],[[15,0.332,0.669]],[[15,0.672,0.922]],[[16,0.072,0.922]]],
"0580|2026|May/June|4|2":[[[3,0.071,0.434]],[[3,0.437,0.635]],[[3,0.437,0.546],[3,0.637,0.723]],[[3,0.437,0.546],[3,0.726,0.922]],[[4,0.071,0.485]],[[4,0.487,0.743]],[[4,0.746,0.905]],[[5,0.071,0.286]],[[5,0.288,0.506]],[[5,0.508,0.922]],[[6,0.072,0.23]],[[6,0.072,0.184],[6,0.232,0.798]],[[6,0.072,0.184],[7,0.072,0.256]],[[7,0.258,0.503]],[[7,0.506,0.77]],[[7,0.506,0.58],[7,0.773,0.922]],[[8,0.071,0.487]],[[8,0.489,0.912]],[[9,0.071,0.341]],[[9,0.344,0.572]],[[9,0.574,0.922]],[[10,0.071,0.5]],[[10,0.071,0.408],[10,0.503,0.67]],[[10,0.071,0.408],[10,0.672,0.908]],[[10,0.071,0.408],[11,0.071,0.261]],[[11,0.295,0.405]],[[11,0.407,0.594]],[[11,0.597,0.75]],[[11,0.753,0.922]],[[12,0.071,0.343]],[[12,0.071,0.214],[12,0.346,0.587]],[[12,0.071,0.214],[12,0.59,0.859]],[[13,0.071,0.47]],[[13,0.071,0.193],[13,0.473,0.922]],[[14,0.071,0.525]],[[14,0.071,0.432],[14,0.527,0.81]],[[14,0.071,0.432],[15,0.071,0.453]],[[15,0.456,0.922]],[[16,0.079,0.922]]],
"0610|2026|May/June|2|2":[[[2,0.071,0.27]],[[2,0.272,0.604]],[[2,0.607,0.759]],[[2,0.761,0.906]],[[3,0.071,0.663]],[[3,0.666,0.892]],[[4,0.071,0.238]],[[4,0.24,0.857]],[[5,0.071,0.269]],[[5,0.271,0.684]],[[6,0.071,0.454]],[[6,0.463,0.776]],[[7,0.071,0.222]],[[7,0.224,0.728]],[[7,0.739,0.895]],[[8,0.071,0.264]],[[8,0.272,0.424]],[[8,0.427,0.733]],[[9,0.071,0.595]],[[9,0.603,0.755]],[[9,0.757,0.913]],[[10,0.071,0.285]],[[10,0.308,0.779]],[[11,0.071,0.338]],[[11,0.431,0.615]],[[11,0.618,0.77]],[[11,0.772,0.922]],[[12,0.071,0.281]],[[12,0.289,0.499]],[[12,0.507,0.818]],[[13,0.071,0.402]],[[13,0.404,0.893]],[[14,0.071,0.406]],[[14,0.418,0.819]],[[15,0.071,0.222]],[[15,0.224,0.377]],[[15,0.379,0.566]],[[15,0.569,0.827]],[[16,0.071,0.222]],[[16,0.224,0.922]]],
"0610|2026|May/June|4|2":[[[2,0.071,0.922]],[[2,0.071,0.823],[3,0.071,0.264]],[[2,0.071,0.823],[3,0.267,0.384]],[[2,0.071,0.823],[3,0.386,0.52]],[[3,0.523,0.922]],[[4,0.071,0.266]],[[4,0.269,0.652]],[[4,0.655,0.76]],[[4,0.655,0.699],[4,0.763,0.822]],[[4,0.655,0.699],[4,0.825,0.922]],[[5,0.071,0.436]],[[5,0.439,0.922]],[[6,0.071,0.583]],[[8,0.071,0.892]],[[8,0.071,0.377],[9,0.071,0.922]],[[10,0.099,0.174]],[[10,0.176,0.703]],[[10,0.176,0.572],[11,0.071,0.374]],[[10,0.176,0.572],[11,0.377,0.922]],[[12,0.071,0.922]],[[13,0.071,0.922]],[[14,0.071,0.851]],[[15,0.071,0.313]],[[15,0.315,0.467]],[[15,0.469,0.575]],[[15,0.578,0.922]],[[16,0.071,0.621]],[[16,0.071,0.482],[16,0.623,0.698]],[[16,0.071,0.482],[16,0.7,0.775]],[[16,0.071,0.482],[16,0.777,0.86]],[[16,0.071,0.482],[17,0.071,0.143]],[[16,0.071,0.482],[17,0.145,0.374]]],
"0620|2026|May/June|2|2":[[[2,0.071,0.254]],[[2,0.256,0.546]],[[2,0.554,0.673]],[[2,0.766,0.922]],[[3,0.071,0.33]],[[3,0.333,0.486]],[[3,0.489,0.673]],[[3,0.675,0.873]],[[4,0.071,0.238]],[[4,0.24,0.444]],[[4,0.447,0.872]],[[5,0.071,0.254]],[[5,0.256,0.483]],[[5,0.492,0.872]],[[6,0.071,0.287]],[[6,0.289,0.473]],[[6,0.475,0.77]],[[7,0.071,0.332]],[[7,0.338,0.691]],[[7,0.699,0.855]],[[8,0.071,0.392]],[[8,0.4,0.611]],[[8,0.613,0.827]],[[9,0.071,0.222]],[[9,0.224,0.513]],[[9,0.521,0.737]],[[9,0.74,0.902]],[[10,0.071,0.286]],[[10,0.288,0.444]],[[10,0.447,0.632]],[[10,0.634,0.844]],[[11,0.071,0.354]],[[11,0.357,0.607]],[[11,0.61,0.766]],[[11,0.768,0.922]],[[12,0.071,0.473]],[[12,0.483,0.768]],[[13,0.071,0.456]],[[13,0.476,0.629]],[[13,0.631,0.742]]],
"0620|2026|May/June|4|2":[[[2,0.13,0.189]],[[2,0.191,0.251]],[[2,0.253,0.328]],[[2,0.361,0.421]],[[2,0.423,0.482]],[[2,0.485,0.598]],[[3,0.071,0.112],[3,0.145,0.48]],[[3,0.071,0.112],[3,0.482,0.557]],[[3,0.071,0.112],[3,0.59,0.68]],[[3,0.071,0.112],[3,0.683,0.922]],[[4,0.099,0.174]],[[4,0.176,0.251]],[[4,0.253,0.374]],[[4,0.377,0.513]],[[4,0.377,0.436],[4,0.516,0.652]],[[4,0.377,0.436],[4,0.655,0.845]],[[5,0.071,0.22]],[[5,0.071,0.112],[5,0.223,0.282]],[[5,0.071,0.112],[5,0.284,0.406]],[[5,0.071,0.112],[5,0.408,0.467]],[[5,0.071,0.112],[5,0.47,0.922]],[[6,0.099,0.22]],[[6,0.222,0.343]],[[6,0.346,0.544]],[[6,0.346,0.482],[6,0.547,0.714]],[[6,0.346,0.482],[6,0.716,0.776]],[[6,0.346,0.482],[6,0.778,0.891]],[[7,0.099,0.158]],[[7,0.161,0.922]],[[8,0.13,0.235]],[[8,0.238,0.297]],[[8,0.3,0.374]],[[8,0.377,0.56]],[[8,0.377,0.436],[8,0.562,0.768]],[[9,0.071,0.251]],[[9,0.071,0.143],[9,0.253,0.922]],[[9,0.071,0.143],[10,0.071,0.622]],[[10,0.624,0.922]],[[12,0.071,0.366]],[[12,0.071,0.288],[12,0.399,0.458]],[[12,0.071,0.288],[12,0.461,0.52]],[[12,0.071,0.288],[12,0.522,0.582]],[[12,0.071,0.288],[12,0.584,0.659]],[[12,0.071,0.288],[12,0.661,0.767]],[[12,0.071,0.288],[12,0.769,0.883]],[[12,0.071,0.288],[13,0.071,0.22]],[[12,0.071,0.288],[13,0.071,0.158],[13,0.222,0.282]],[[12,0.071,0.288],[13,0.071,0.158],[13,0.284,0.359]],[[12,0.071,0.288],[13,0.361,0.569]],[[12,0.071,0.288],[13,0.361,0.405],[13,0.572,0.631]]],
"0625|2026|May/June|2|2":[[[2,0.071,0.348]],[[2,0.351,0.679]],[[2,0.681,0.836]],[[3,0.071,0.216]],[[3,0.218,0.541]],[[3,0.543,0.674]],[[3,0.677,0.922]],[[4,0.071,0.216]],[[4,0.218,0.412]],[[4,0.414,0.677]],[[5,0.071,0.388]],[[5,0.391,0.61]],[[5,0.613,0.765]],[[6,0.071,0.364]],[[7,0.071,0.802]],[[8,0.071,0.252]],[[8,0.255,0.495]],[[8,0.497,0.644]],[[8,0.646,0.801]],[[9,0.071,0.246]],[[9,0.249,0.507]],[[9,0.509,0.687]],[[9,0.689,0.889]],[[10,0.071,0.306]],[[10,0.309,0.628]],[[10,0.666,0.85]],[[11,0.071,0.503]],[[11,0.55,0.696]],[[11,0.698,0.869]],[[12,0.071,0.246]],[[12,0.249,0.374]],[[12,0.456,0.845]],[[13,0.071,0.214]],[[13,0.216,0.478]],[[14,0.071,0.438]],[[14,0.44,0.705]],[[14,0.707,0.922]],[[15,0.071,0.276]],[[15,0.279,0.364]],[[15,0.366,0.49]]],
"0625|2026|May/June|4|2":[[[2,0.071,0.505]],[[2,0.071,0.367],[2,0.508,0.702]],[[2,0.735,0.795]],[[2,0.797,0.922]],[[3,0.099,0.158]],[[3,0.161,0.515]],[[3,0.548,0.684]],[[3,0.687,0.922]],[[4,0.071,0.634]],[[4,0.071,0.422],[4,0.636,0.819]],[[4,0.071,0.422],[5,0.071,0.259]],[[4,0.071,0.375],[5,0.262,0.922]],[[6,0.071,0.143]],[[6,0.145,0.401]],[[6,0.145,0.189],[6,0.403,0.586]],[[6,0.145,0.189],[6,0.589,0.914]],[[7,0.071,0.344]],[[7,0.346,0.922]],[[8,0.071,0.205]],[[8,0.207,0.699]],[[8,0.701,0.861]],[[9,0.071,0.563]],[[9,0.071,0.362],[9,0.565,0.805]],[[9,0.808,0.922]],[[10,0.071,0.174]],[[10,0.176,0.42]],[[10,0.423,0.808]],[[10,0.423,0.724],[11,0.071,0.313]],[[10,0.423,0.724],[11,0.315,0.922]],[[12,0.099,0.22]],[[12,0.222,0.704]],[[12,0.706,0.828]],[[12,0.83,0.922]],[[13,0.099,0.297]],[[13,0.3,0.452]],[[13,0.454,0.652]],[[13,0.655,0.922]],[[14,0.071,0.356]],[[14,0.358,0.606]],[[15,0.071,0.158]],[[15,0.161,0.432]]],
"0973|2026|May/June|2|2":[[[2,0.071,0.252]],[[2,0.255,0.458]],[[2,0.527,0.675]],[[2,0.678,0.862]],[[3,0.071,0.472]],[[3,0.474,0.836]],[[4,0.071,0.469]],[[4,0.471,0.619]],[[4,0.622,0.776]],[[5,0.071,0.677]],[[5,0.679,0.863]],[[6,0.071,0.529]],[[7,0.071,0.537]],[[7,0.54,0.688]],[[7,0.69,0.844]],[[8,0.071,0.217]],[[8,0.219,0.402]],[[8,0.404,0.782]],[[8,0.785,0.922]],[[9,0.071,0.504]],[[9,0.506,0.669]],[[9,0.672,0.874]],[[10,0.071,0.216]],[[10,0.218,0.426]],[[10,0.429,0.612]],[[10,0.614,0.768]],[[11,0.071,0.539]],[[12,0.071,0.483]],[[12,0.486,0.922]],[[13,0.071,0.568]],[[13,0.571,0.672]],[[13,0.674,0.888]],[[14,0.071,0.295]],[[14,0.298,0.712]],[[15,0.071,0.542]],[[15,0.544,0.879]],[[16,0.071,0.526]],[[16,0.528,0.788]],[[17,0.071,0.246]],[[17,0.249,0.403]]],
"0973|2026|May/June|4|2":[[[2,0.071,0.561]],[[2,0.071,0.484],[2,0.563,0.638]],[[2,0.071,0.484],[2,0.641,0.893]],[[2,0.071,0.484],[3,0.071,0.158]],[[2,0.071,0.484],[3,0.161,0.922]],[[2,0.071,0.484],[4,0.071,0.868]],[[6,0.071,0.506]],[[6,0.071,0.429],[6,0.508,0.692]],[[6,0.071,0.429],[6,0.694,0.776]],[[6,0.071,0.429],[7,0.071,0.922]],[[8,0.071,0.722]],[[8,0.071,0.328],[9,0.071,0.467]],[[8,0.071,0.328],[9,0.47,0.922]],[[8,0.071,0.328],[10,0.071,0.679]],[[12,0.099,0.313]],[[12,0.315,0.681]],[[12,0.315,0.535],[13,0.071,0.511]],[[13,0.544,0.665]],[[13,0.668,0.922]],[[14,0.099,0.344]],[[14,0.346,0.513]],[[14,0.516,0.629]],[[15,0.099,0.189]],[[15,0.191,0.313]],[[15,0.315,0.922]],[[16,0.071,0.374]],[[16,0.377,0.583]],[[17,0.071,0.46]],[[17,0.462,0.922]],[[18,0.071,0.297]],[[18,0.3,0.421]],[[18,0.3,0.359],[18,0.423,0.66]],[[20,0.071,0.229]],[[20,0.071,0.139],[20,0.232,0.913],[21,0.071,0.123]],[[20,0.071,0.139],[20,0.232,0.913],[21,0.126,0.3]],[[20,0.071,0.139],[21,0.303,0.433]],[[20,0.071,0.139],[21,0.435,0.55]],[[20,0.071,0.139],[21,0.435,0.49],[21,0.553,0.72]],[[20,0.071,0.139],[21,0.722,0.922]],[[22,0.071,0.622]],[[22,0.071,0.56],[22,0.624,0.684]],[[22,0.071,0.56],[22,0.686,0.776]],[[22,0.071,0.56],[22,0.779,0.922]],[[22,0.071,0.56],[23,0.071,0.462]],[[22,0.071,0.56],[23,0.071,0.385],[23,0.465,0.922]],[[24,0.071,0.205]],[[24,0.207,0.759]],[[24,0.207,0.666],[24,0.761,0.922]],[[25,0.071,0.328]],[[25,0.071,0.158],[25,0.33,0.922]],[[26,0.071,0.127]],[[26,0.13,0.205]],[[26,0.207,0.313]],[[26,0.315,0.405]],[[26,0.408,0.583]],[[27,0.071,0.922]],[[28,0.071,0.158]],[[28,0.161,0.38]],[[28,0.382,0.816]],[[28,0.382,0.635],[29,0.071,0.27]],[[29,0.272,0.922]],[[30,0.099,0.205]],[[30,0.207,0.266]],[[30,0.269,0.405]],[[30,0.408,0.482]],[[30,0.485,0.629]],[[31,0.071,0.423]],[[31,0.425,0.608]]]
};
/* (9-1) papers are laid out identically to their A*-G equivalents,
   so they reuse the same crop regions. */
[["0980","0580",[2,4]],["0990","0500",[1,2]],["0972","0625",[2,4]],
 ["0971","0620",[2,4]],["0970","0610",[2,4]]].forEach(([a,b,papers])=>{
  papers.forEach(paper=>{
    SOLVED_CROPS[a+"|2026|May/June|"+paper+"|2"]=
      SOLVED_CROPS[b+"|2026|May/June|"+paper+"|2"];
  });
});
function solvedCropFor(key,i){
  const list=SOLVED_CROPS[key];
  return list&&list[i]&&list[i].length?list[i]:null;
}

function solvedKey(code,year,sess,paper,variant){
  return [code,year,sess,paper,variant||""].join("|");
}
function hasSolved(code,year,sess,paper,variant){
  return !!SOLVED_INDEX[solvedKey(code,year,sess,paper,variant)];
}
function solvedForDoc(d){
  return !!d&&hasSolved(d.code,d.year,d.sess,d.paper,d.variant);
}
function solvedCount(){return Object.keys(SOLVED_INDEX).length}
function loadSolvedData(code){
  if(SOLVED_LOADED[code])return Promise.resolve();
  const loader=SOLVED_LOADERS[code];
  if(!loader)return Promise.reject(new Error("solved data not bundled for "+code));
  try{
    loader();
    SOLVED_LOADED[code]=1;
    return Promise.resolve();
  }catch(e){
    return Promise.reject(e);
  }
}
function prefetchSolved(code){
  if(code&&SOLVED_INDEX&&Object.keys(SOLVED_INDEX).some(k=>k.startsWith(code+"|")))
    loadSolvedData(code).catch(()=>{});
}
/* tiny markup: **bold** only, everything else escaped */
function solvedText(v){
  return esc(v).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
}
function solvedAnswerHTML(answer){
  const lines=String(answer).split("\n").map(l=>l.trim()).filter(Boolean);
  let html="",list=null;
  const flush=()=>{if(list){html+="<ul>"+list.map(li=>"<li>"+solvedText(li)+"</li>").join("")+"</ul>";list=null}};
  lines.forEach(line=>{
    if(line.startsWith("• ")){if(!list)list=[];list.push(line.slice(2))}
    else{flush();html+="<p>"+solvedText(line)+"</p>"}
  });
  flush();
  return html;
}
const solvedState={key:null,hideQ:false,opened:new Set()};
function solvedOpenedStore(){
  try{
    if(typeof paperflyStore!=="undefined"){
      if(!paperflyStore.solvedOpened||typeof paperflyStore.solvedOpened!=="object")
        paperflyStore.solvedOpened={};
      return paperflyStore.solvedOpened;
    }
  }catch(e){}
  return {};
}
function solvedShotHTML(card,i,key){
  const segs=solvedCropFor(key,i);
  if(!segs)return "";
  const heightFrac=segs.reduce((a,sg)=>a+(sg[2]-sg[1]),0);
  const ratio=heightFrac*1.415/0.908; /* display height / width */
  const page=segs[0][0];
  return `<figure class="solved-shot${ratio>1.35?" tall":""}" data-shot="${i}">
    <div class="solved-shot-view" style="aspect-ratio:${(1/Math.max(ratio,.12)).toFixed(3)}">
      <canvas role="img" aria-label="Screenshot of question ${esc(card.q)} from the past paper"></canvas>
      <span class="solved-shot-loading"><span class="solved-spinner" aria-hidden="true"></span>Loading the question from the paper…</span>
    </div>
    <figcaption>
      <span class="solved-shot-cap">From the question paper · page ${page}</span>
      <span class="solved-shot-btns">
        <button type="button" data-shot-zoom="${i}" aria-label="Zoom in on question ${esc(card.q)}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3M11 8v6M8 11h6"/></svg>Zoom in</button>
        <button type="button" data-shot-open="${i}" aria-label="Open the whole paper at page ${page}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M9 12h6M9 16h6"/></svg>Open whole paper</button>
      </span>
    </figcaption>
  </figure>`;
}
function solvedCardHTML(card,i,key){
  const opened=solvedState.opened.has(i);
  const shot=solvedShotHTML(card,i,key);
  return `<article class="solved-card${opened?" opened":""}${shot?" has-shot":""}" data-solved-card="${i}">
    <div class="solved-card-head">
      <span class="solved-qnum">${esc(card.q)}</span>
      <h3>${solvedText(card.head)}</h3>
      <span class="solved-marks" title="Marks for this part">[${card.marks}]</span>
    </div>
    ${shot}
    ${card.question?`<p class="solved-question">${solvedText(card.question)}</p>`:""}
    <button class="solved-toggle" type="button" data-solved-toggle="${i}" aria-expanded="${opened}">
      <span>${opened?"Hide the working":"Show how to do it"}</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <div class="solved-body"><div class="solved-body-in">
      ${card.steps&&card.steps.length?`<ol class="solved-steps">${card.steps.map(s=>`<li>${solvedText(s)}</li>`).join("")}</ol>`:""}
      <div class="solved-answer">
        <span class="solved-answer-label">Answer</span>
        ${solvedAnswerHTML(card.answer)}
      </div>
      ${card.trap?`<div class="solved-trap">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 10v4m0 3.2v.1"/></svg>
        <p><b>Trap.</b> ${solvedText(card.trap)}</p>
      </div>`:""}
      ${card.topic?`<p class="solved-revise">Revise this: <b>${esc(card.topic)}</b></p>`:""}
    </div></div>
  </article>`;
}
/* ---- question screenshots: crop the real QP PDF page with PDF.js ----
   Reuses the desk's own PDF fetch/cache (same-origin /api/pdf first,
   then the existing routes) and, when the QP is already open in the
   desk, its loaded document — so crops appear fast and work offline
   for papers already fetched. Renders lazily as cards approach the
   viewport, one at a time, caching each rendered page. */
let solvedShotCtx=null;
function solvedQpUrl(d){
  try{
    const r=(typeof realFor==="function")?realFor(d.code,d.year,d.sess,d.paper,d.variant):null;
    if(r&&r.qp)return r.qp;
  }catch(e){}
  const sc={"May/June":"s","Oct/Nov":"w","Feb/March":"m"}[d.sess]||"s";
  return "https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/"+
    d.code+"_"+sc+String(d.year).slice(2)+"_qp_"+d.paper+(d.variant||"")+".pdf";
}
function solvedPdfDoc(ctx){
  if(ctx.docPromise)return ctx.docPromise;
  ctx.docPromise=(async()=>{
    if(typeof pdfState!=="undefined"&&pdfState.paper&&
       pdfState.paper.doc&&pdfState.paper.url===ctx.url)
      return pdfState.paper.doc;
    const pdfjs=await loadPdfJs();
    const bytes=await fetchPdfBytes(ctx.url);
    return pdfjs.getDocument({data:new Uint8Array(bytes.slice(0)),
      standardFontDataUrl:"assets/standard_fonts/"}).promise;
  })();
  ctx.docPromise.catch(()=>{ctx.docPromise=null});
  return ctx.docPromise;
}
function solvedPageCanvas(ctx,pageNum){
  if(ctx.pages.has(pageNum))return ctx.pages.get(pageNum);
  const promise=(async()=>{
    const doc=await solvedPdfDoc(ctx);
    const page=await doc.getPage(pageNum);
    const base=page.getViewport({scale:1});
    const scale=Math.min(2.6,1500/base.width);
    const vp=page.getViewport({scale});
    const canvas=document.createElement("canvas");
    canvas.width=Math.floor(vp.width);canvas.height=Math.floor(vp.height);
    const g=canvas.getContext("2d");
    g.fillStyle="#fff";g.fillRect(0,0,canvas.width,canvas.height);
    await page.render({canvasContext:g,viewport:vp}).promise;
    return canvas;
  })();
  ctx.pages.set(pageNum,promise);
  promise.catch(()=>ctx.pages.delete(pageNum));
  return promise;
}
async function drawSolvedShot(ctx,fig){
  const i=+fig.dataset.shot;
  const segs=solvedCropFor(ctx.key,i);
  if(!segs||fig.dataset.state)return;
  fig.dataset.state="loading";
  try{
    const pageCanvases=[];
    for(const sg of segs)pageCanvases.push(await solvedPageCanvas(ctx,sg[0]));
    if(ctx!==solvedShotCtx||!fig.isConnected)return;
    const X0=0.05,X1=0.958;
    const srcW=pageCanvases[0].width;
    const outW=Math.floor(srcW*(X1-X0));
    const parts=segs.map((sg,k)=>{
      const pc=pageCanvases[k];
      return {pc,sy:sg[1]*pc.height,sh:(sg[2]-sg[1])*pc.height,
        dh:Math.round(outW*((sg[2]-sg[1])*pc.height)/(pc.width*(X1-X0)))};
    });
    const divider=parts.length>1?10:0;
    const outH=parts.reduce((a,p)=>a+p.dh,0)+divider*(parts.length-1);
    const canvas=fig.querySelector("canvas");
    canvas.width=outW;canvas.height=outH;
    const g=canvas.getContext("2d");
    g.fillStyle="#fff";g.fillRect(0,0,outW,outH);
    let y=0;
    parts.forEach((p,k)=>{
      g.drawImage(p.pc,p.pc.width*X0,p.sy,p.pc.width*(X1-X0),p.sh,0,y,outW,p.dh);
      y+=p.dh;
      if(k<parts.length-1){g.fillStyle="#cbd5e1";g.fillRect(0,y,outW,divider);y+=divider}
    });
    fig.dataset.state="done";
    fig.classList.add("ready");
    const loading=fig.querySelector(".solved-shot-loading");
    if(loading)loading.remove();
  }catch(e){
    fig.dataset.state="failed";
    fig.classList.add("failed");
    const card=fig.closest(".solved-card");
    if(card)card.classList.add("shot-failed");
    const loading=fig.querySelector(".solved-shot-loading");
    if(loading)loading.innerHTML="Question screenshot could not load — the question is written out below. "+
      '<button type="button" data-shot-retry="'+i+'">Try again</button>';
  }
}
function queueSolvedShot(ctx,fig){
  if(!fig||fig.dataset.state)return;
  ctx.queue=ctx.queue.then(()=>drawSolvedShot(ctx,fig)).catch(()=>{});
}
function solvedShotZoom(fig,card){
  const canvas=fig&&fig.querySelector("canvas");
  if(!canvas||fig.dataset.state!=="done"){
    if(fig){fig.dataset.state="";queueSolvedShot(solvedShotCtx,fig)}
    return;
  }
  closeSolvedZoom();
  const overlay=document.createElement("div");
  overlay.className="solved-zoom";overlay.id="solvedZoom";
  overlay.setAttribute("role","dialog");
  overlay.setAttribute("aria-label","Question "+(card?card.q:"")+" enlarged");
  overlay.innerHTML=`<div class="solved-zoom-bar">
      <span>Question ${esc(card?card.q:"")} · from the past paper</span>
      <button type="button" class="solved-zoom-close" aria-label="Close enlarged question">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>Close</button>
    </div>
    <div class="solved-zoom-scroll"><img alt="Screenshot of question ${esc(card?card.q:"")} from the past paper"></div>`;
  overlay.querySelector("img").src=canvas.toDataURL("image/jpeg",0.92);
  document.body.appendChild(overlay);
  overlay.querySelector(".solved-zoom-close").onclick=closeSolvedZoom;
  overlay.addEventListener("click",e=>{if(e.target===overlay)closeSolvedZoom()});
  overlay.querySelector(".solved-zoom-close").focus();
}
function closeSolvedZoom(){
  const overlay=$("#solvedZoom");
  if(overlay)overlay.remove();
}
document.addEventListener("keydown",e=>{
  if(e.key==="Escape")closeSolvedZoom();
});
function initSolvedShots(data,d){
  const key=solvedKey(d.code,d.year,d.sess,d.paper,d.variant);
  const ctx={key,url:solvedQpUrl(d),doc:d,pages:new Map(),
    queue:Promise.resolve(),docPromise:null,observer:null};
  solvedShotCtx=ctx;
  const cardsEl=$("#solvedCards");
  const scrollEl=$("#solvedScroll");
  if(!cardsEl)return ctx;
  const figs=[...cardsEl.querySelectorAll(".solved-shot")];
  if("IntersectionObserver" in window&&scrollEl){
    ctx.observer=new IntersectionObserver(entries=>{
      entries.forEach(en=>{
        if(en.isIntersecting){queueSolvedShot(ctx,en.target);ctx.observer.unobserve(en.target)}
      });
    },{root:scrollEl,rootMargin:"700px 0px"});
    figs.forEach(fig=>ctx.observer.observe(fig));
  }else{
    figs.slice(0,6).forEach(fig=>queueSolvedShot(ctx,fig));
  }
  cardsEl.addEventListener("click",e=>{
    const zoomBtn=e.target.closest("[data-shot-zoom]");
    const openBtn=e.target.closest("[data-shot-open]");
    const retryBtn=e.target.closest("[data-shot-retry]");
    if(zoomBtn){
      const i=+zoomBtn.dataset.shotZoom;
      solvedShotZoom(cardsEl.querySelector('[data-shot="'+i+'"]'),data.cards[i]);
    }else if(openBtn){
      const i=+openBtn.dataset.shotOpen;
      const segs=solvedCropFor(key,i);
      const page=segs?segs[0][0]:1;
      if(typeof showTab==="function")showTab("paper");
      setTimeout(()=>{if(typeof goToPage==="function")goToPage(page,true,"paper")},60);
    }else if(retryBtn){
      const i=+retryBtn.dataset.shotRetry;
      const fig=cardsEl.querySelector('[data-shot="'+i+'"]');
      if(fig){
        fig.dataset.state="";fig.classList.remove("failed");
        const card=fig.closest(".solved-card");
        if(card)card.classList.remove("shot-failed");
        const loading=fig.querySelector(".solved-shot-loading");
        if(loading)loading.innerHTML='<span class="solved-spinner" aria-hidden="true"></span>Loading the question from the paper…';
        queueSolvedShot(ctx,fig);
      }
    }
  });
  return ctx;
}
function solvedTopicHTML(cards){
  const byTopic={};
  cards.forEach(c=>{if(c.topic)byTopic[c.topic]=(byTopic[c.topic]||0)+(+c.marks||0)});
  const rows=Object.entries(byTopic).sort((a,b)=>b[1]-a[1]);
  if(rows.length<2)return"";
  const max=rows[0][1],total=rows.reduce((a,r)=>a+r[1],0);
  return `<section class="solved-topics">
    <h3>Where the marks were</h3>
    ${rows.map(([topic,marks])=>`<div class="solved-topic-row">
      <span class="solved-topic-name">${esc(topic)}</span>
      <span class="solved-topic-bar"><i style="width:${Math.max(4,Math.round(marks/max*100))}%"></i></span>
      <span class="solved-topic-marks">${marks} mark${marks===1?"":"s"}</span>
    </div>`).join("")}
    <p class="solved-topic-note">${total} marks across ${rows.length} topics. Revise the longest bars first.</p>
  </section>`;
}
function renderSolved(data,d){
  const pane=$("#paneSolved");
  const cards=data.cards||[];
  const totalMarks=data.totalMarks||cards.reduce((a,c)=>a+(+c.marks||0),0);
  pane.innerHTML=`<div class="solved-scroll" id="solvedScroll">
    <div class="solved-in">
      <div class="solved-hero">
        <div class="solved-kicker"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>Solved · worked through, a question at a time</div>
        <h2>Paper ${esc(d.paper)}${esc(d.variant||"")} · ${esc(d.sess)} ${esc(d.year)}</h2>
        <p class="solved-sub">${esc(d.subject)} ${esc(d.code)} · ${esc(d.qual)}</p>
        <div class="solved-meta">
          <span>${totalMarks} marks</span>
          ${data.duration?`<span>${esc(data.duration)}</span>`:""}
          <span>${cards.length} question parts</span>
          <span>One point per mark</span>
        </div>
        ${data.strategy&&data.strategy.length?`<div class="solved-strategy">
          <h3>How to approach this paper</h3>
          <ul>${data.strategy.map(s=>`<li>${solvedText(s)}</li>`).join("")}</ul>
        </div>`:""}
      </div>
      <div class="solved-controls">
        <button class="solved-ctl" type="button" id="solvedShowAll" aria-pressed="false">Show every answer</button>
        <button class="solved-ctl" type="button" id="solvedHideQ" aria-pressed="${solvedState.hideQ}">${solvedState.hideQ?"Show questions":"Hide questions"}</button>
        <span class="solved-progress" id="solvedProgress"></span>
      </div>
      <div class="solved-cards${solvedState.hideQ?" hide-questions":""}" id="solvedCards">
        ${cards.map((card,i)=>solvedCardHTML(card,i,solvedState.key)).join("")}
      </div>
      ${solvedTopicHTML(cards)}
      ${solvedState.key==="0980|2026|May/June|2|2"?`<p class="solved-disclaimer">Note: the archive copy of the 0980/22 question paper is misfiled (it contains an ICT paper), so the question screenshots and QP for this paper come from the identical Mathematics 0580/22 paper — same questions, same mark scheme.</p>`:""}
      <p class="solved-disclaimer">Solved answers are paperfly's own explanations, written from the official mark scheme for this paper and simplified so each mark is one clear point you can memorise and write. Wording is original — check the MS tab for the examiner's exact phrasing and every acceptable alternative.</p>
    </div>
  </div>`;
  const cardsEl=$("#solvedCards");
  const shotCtx=initSolvedShots(data,d);
  const progress=$("#solvedProgress");
  const showAllBtn=$("#solvedShowAll");
  function syncProgress(){
    const n=solvedState.opened.size;
    progress.textContent=n+" / "+cards.length+" opened";
    const all=n===cards.length&&cards.length>0;
    showAllBtn.textContent=all?"Hide every answer":"Show every answer";
    showAllBtn.setAttribute("aria-pressed",all);
  }
  function setCard(i,open,save){
    const el=cardsEl.querySelector('[data-solved-card="'+i+'"]');
    if(!el)return;
    el.classList.toggle("opened",open);
    const btn=el.querySelector("[data-solved-toggle]");
    btn.setAttribute("aria-expanded",open);
    btn.querySelector("span").textContent=open?"Hide the working":"Show how to do it";
    if(open){solvedState.opened.add(i);
      queueSolvedShot(shotCtx,el.querySelector(".solved-shot"))}
    else solvedState.opened.delete(i);
    if(save!==false){
      const store=solvedOpenedStore();
      store[solvedState.key]=[...solvedState.opened];
      if(typeof saveState==="function")saveState();
    }
    syncProgress();
  }
  cardsEl.addEventListener("click",e=>{
    const btn=e.target.closest("[data-solved-toggle]");
    if(!btn)return;
    const i=+btn.dataset.solvedToggle;
    setCard(i,!solvedState.opened.has(i));
  });
  showAllBtn.onclick=()=>{
    const openAll=solvedState.opened.size!==cards.length;
    cards.forEach((c,i)=>setCard(i,openAll,false));
    const store=solvedOpenedStore();
    store[solvedState.key]=[...solvedState.opened];
    if(typeof saveState==="function")saveState();
    syncProgress();
  };
  $("#solvedHideQ").onclick=e=>{
    solvedState.hideQ=!solvedState.hideQ;
    cardsEl.classList.toggle("hide-questions",solvedState.hideQ);
    e.currentTarget.textContent=solvedState.hideQ?"Show questions":"Hide questions";
    e.currentTarget.setAttribute("aria-pressed",solvedState.hideQ);
  };
  syncProgress();
}
function showSolved(){
  const d=(typeof currentDoc!=="undefined")?currentDoc:null;
  if(!solvedForDoc(d))return false;
  if(typeof clearSelection==="function")clearSelection();
  /* leave split view: Solved is a single reading column */
  if(typeof split!=="undefined"&&split){
    split=false;
    $("#splitToggle").setAttribute("aria-pressed","false");
    $("#splitToggle").classList.remove("on");
    $("#divider").classList.add("hidden");
    $("#panes").classList.remove("split");
    $("#panePaper").style.flex="";$("#paneMs").style.flex="";
  }
  $("#tabPaper").classList.remove("on");
  $("#tabMs").classList.remove("on");
  $("#tabPaper").setAttribute("aria-selected","false");
  $("#tabMs").setAttribute("aria-selected","false");
  const tab=$("#tabSolved");
  tab.hidden=false;tab.classList.add("on");
  tab.setAttribute("aria-selected","true");
  $("#panePaper").classList.add("hidden");
  $("#paneMs").classList.add("hidden");
  $("#paneSolved").classList.remove("hidden");
  document.body.classList.add("solved-on");
  /* Solved belongs to the paper, even if thresholds were showing */
  if(typeof syncDeskTitle==="function")syncDeskTitle();
  if(typeof lastOpened!=="undefined"&&lastOpened.started&&!lastOpened.uploaded){
    lastOpened.doc.type="solved";
    if(typeof renderContinue==="function")renderContinue();
    if(typeof saveState==="function")saveState();
  }
  const key=solvedKey(d.code,d.year,d.sess,d.paper,d.variant);
  if(solvedState.key!==key){
    solvedState.key=key;
    solvedState.hideQ=false;
    const saved=solvedOpenedStore()[key];
    solvedState.opened=new Set(Array.isArray(saved)?saved:[]);
    const pane=$("#paneSolved");
    pane.innerHTML=`<div class="solved-scroll"><div class="solved-in">
      <div class="solved-loading" role="status"><span class="solved-spinner" aria-hidden="true"></span>Loading Solved…</div>
    </div></div>`;
    loadSolvedData(d.code).then(()=>{
      if(solvedState.key!==key||!document.body.classList.contains("solved-on"))return;
      const data=SOLVED_DATA[key];
      if(data)renderSolved(data,d);
      else pane.innerHTML=`<div class="solved-scroll"><div class="solved-in">
        <div class="solved-loading">Solved for this paper is not ready yet — use the QP and MS tabs.</div>
      </div></div>`;
    }).catch(()=>{
      if(solvedState.key!==key)return;
      pane.innerHTML=`<div class="solved-scroll"><div class="solved-in">
        <div class="solved-loading">Solved could not load. Check your connection and tap Solved again.</div>
      </div></div>`;
    });
  }
  if(typeof syncDeskMenu==="function")syncDeskMenu();
  return true;
}
function hideSolvedPane(){
  document.body.classList.remove("solved-on");
  const pane=$("#paneSolved");
  if(pane)pane.classList.add("hidden");
  const tab=$("#tabSolved");
  if(tab){tab.classList.remove("on");tab.setAttribute("aria-selected","false")}
}
function syncSolvedTab(){
  const tab=$("#tabSolved");
  if(!tab)return;
  const d=(typeof currentDoc!=="undefined")?currentDoc:null;
  tab.hidden=!solvedForDoc(d);
  if(tab.hidden)hideSolvedPane();
  else prefetchSolved(d.code);
}
document.addEventListener("DOMContentLoaded",()=>{
  const tab=$("#tabSolved");
  if(tab){
    tab.addEventListener("click",()=>showSolved());
    tab.addEventListener("pointerenter",()=>{
      const d=(typeof currentDoc!=="undefined")?currentDoc:null;
      if(d)prefetchSolved(d.code);
    });
  }
});
/* prefetch a subject's Solved data as soon as its Solved button is
   touched or hovered in the paper rows, so opening feels instant */
document.addEventListener("pointerdown",e=>{
  const b=e.target.closest&&e.target.closest(".doc-btn.solved");
  if(b&&b.dataset.solvedCode)prefetchSolved(b.dataset.solvedCode);
},{passive:true});
document.addEventListener("mouseover",e=>{
  const b=e.target.closest&&e.target.closest(".doc-btn.solved");
  if(b&&b.dataset.solvedCode)prefetchSolved(b.dataset.solvedCode);
},{passive:true});

/* ================= Solved subject data (bundled) =================
   One lazy loader per subject; executed on first Solved open/hover
   for that subject only, so initial page load stays fast. */
SOLVED_LOADERS["0417"]=function(){
/* Solved data: ICT 0417 — own explanations from the official mark schemes. */
SOLVED_DATA["0417|2026|May/June|1|2"]={
 duration:"1 hour 30 minutes",totalMarks:80,
 strategy:[
  "80 marks in 90 minutes — about **a minute a mark**. Short 'state' questions should take seconds; save the time for the 6-mark discuss questions.",
  "One point per mark. A [3] question wants three separate points, not one long sentence — write them as short separate lines.",
  "For 6-mark 'discuss/compare' questions, split your answer: about three points on each side. All six on one side cannot score full marks.",
  "Never use brand names — the paper warns they earn no marks. Say 'anti-virus software', not a product name.",
  "Context is marks: link points to the scenario (museum, weather station, university) instead of writing generic ICT facts."
 ],
 cards:[
 {q:"1",head:"Health issues from computer use",marks:4,topic:"Health and safety",
  question:"State the health issue most likely caused by each of: prolonged mouse clicking; staring at a screen for a long time; sitting too close to the screen; not using a foot rest. Answers must be different.",
  steps:["Four items, four marks — one named condition each.","The answers must all be different, so plan them before writing: clicking is the hand/wrist one, the two screen ones need two different answers.","Use the proper names — RSI and DVT are the memorisable terms examiners look for."],
  answer:"• Prolonged clicking on the mouse button — **repetitive strain injury (RSI)**\n• Staring at a screen for a long time — **eye strain**\n• Sitting too close to the screen — **headache**\n• Not using a foot rest — **deep vein thrombosis (DVT)**",
  trap:"Writing 'eye strain' twice. The question says answers must be different, so a repeat scores nothing — pair one screen item with eye strain and the other with headache."},
 {q:"2",head:"Features of a spreadsheet formula",marks:2,topic:"Spreadsheets",
  question:"A spreadsheet can contain formulas and functions. State two features of a formula which may not be found in a function.",
  steps:["Think about what you type yourself: a formula is built by the user, a function is ready-made.","Pick two features that belong to the formula side only."],
  answer:"• A formula **starts with an = sign**\n• A formula **contains cell references and operators** (such as +, −, ×, ÷) chosen by the user",
  trap:"'It calculates a value' — functions do that too, so it cannot be a feature a function may not have."},
 {q:"3(a)",head:"Benefits of online museum booking",marks:6,topic:"Online services",
  question:"A city museum lets its many visitors book online. Describe the benefits of using an online booking system.",
  steps:["Six marks: aim for three benefits for visitors and three for the museum.","Each benefit is one short point — speed, queues, any time/anywhere, managing numbers, electronic tickets."],
  answer:"• Visitors can book **at any time**\n• Visitors can book **from anywhere**, without travelling to the museum\n• Booking is **faster** than going to the museum to book\n• Visitors get **immediate feedback** confirming their booked time\n• **Queues at the museum are shorter**, and visitors gain access faster at their set time\n• Staff can **monitor visitor numbers** easily, reducing overcrowding\n• Tickets are sent electronically, cutting printing/postage costs and the chance of losing them",
  trap:"Repeating the same benefit in different words ('faster' and 'quicker') — it is still one point and one mark."},
 {q:"3(b)",head:"Reading the ticket",marks:1,topic:"Input devices",
  question:"The ticket is sent to the visitor and displayed as a QR code. State the input device used to read the ticket.",
  steps:["The ticket shows a QR code, so name the device that reads that code."],
  answer:"A **QR code scanner / reader**.",
  trap:"'A camera' or 'a phone' — too vague. Name the scanner that reads the code."},
 {q:"4(a)",head:"What a computer virus is",marks:3,topic:"Security and malware",
  question:"A student downloaded a file and lost access to his recycle bin; the network manager says a virus caused it. Explain what is meant by a computer virus.",
  steps:["Build the definition in three parts: what it is, what it does to spread, what harm it causes.","Do not just repeat the recycle-bin symptom from the question."],
  answer:"A computer virus is **a piece of software** (a form of **malware**) that **replicates itself** and spreads to other files or computers. It can **corrupt or delete files** and stop the user accessing parts of the computer.",
  trap:"Defining it by the recycle bin — the mark scheme explicitly rejects copying the symptom given in the question."},
 {q:"4(b)",head:"Why restoring a backup may keep the virus",marks:1,topic:"Security and malware",
  question:"The student backs up his important files before removing the virus, then restores them. Explain why this may not remove the virus.",
  steps:["Follow the files: if the virus is inside the backed-up files, where does it go when they come back?"],
  answer:"The virus may have been **copied into the backup** with the files, so when the data is restored the virus **re-enters the computer**.",
  trap:"'Backups don't remove viruses' just restates the question — say where the virus hides and how it returns."},
 {q:"4(c)",head:"Protecting a computer from viruses",marks:4,topic:"Security and malware",
  question:"Describe the methods the student could use to protect his computer system from viruses.",
  steps:["Four marks, four methods: install, update, scan, and be careful what you download/open.","Separate 'install anti-virus' from 'keep it up to date' — they are two different marks."],
  answer:"• **Install anti-virus software**\n• **Keep the anti-virus software up to date** so it recognises new viruses\n• **Run a virus scan regularly**\n• **Do not download software from unknown sources**, and scan email attachments and external memory devices before use",
  trap:"Naming a brand of anti-virus — brand names earn no marks on this paper."},
 {q:"5(a)",head:"Why use tables on a web page",marks:3,topic:"Web authoring",
  question:"A student is creating a web page that contains tables. Explain three reasons for using tables in the web page.",
  steps:["Think layout, not data: tables position content on the page.","Three separate reasons: structure, consistent display, alignment."],
  answer:"• Tables **structure the web page**, organising content into rows and columns\n• They keep the **display consistent**, so the layout stays as designed\n• They let the page **combine different text alignments** in different cells, and make the output less dependent on the browser",
  trap:"'To store data like a database' — on a web page the marks are for layout and structure."},
 {q:"5(b)",head:"Function of an anchor",marks:3,topic:"Web authoring",
  question:"The student has placed an anchor on the web page. Explain the function of an anchor.",
  steps:["An anchor is a jump point inside a page.","Say where it links to, give the classic example, and say why it helps the user."],
  answer:"An anchor **links to a specific location** on the same page (or another page). On long, text-heavy pages it is used to link the **bottom of the page back to the top**, so users can **jump straight to a section without scrolling**.",
  trap:"Confusing an anchor with a hyperlink to another website — the key idea is jumping to a place within a page."},
 {q:"6",head:"Minimising dangers of online gaming",marks:6,topic:"Online safety",
  question:"Many people play games online. Discuss the ways in which potential dangers of using online gaming can be minimised.",
  steps:["Six marks: pick six different dangers and pair each with its protection.","Cover people (strangers, bullying), data (personal information, passwords, location), downloads/links, and time/addiction."],
  answer:"• **Do not share personal information** with other players\n• **Do not share your location** with anyone\n• Only communicate with **people you know**\n• Use a **strong password** and change it regularly\n• **Do not click unknown links** or download suspicious games\n• **Report and block** any abuse or cyberbullying\n• Play games in the **correct age range**, with parental controls or supervision for children\n• **Limit playing time** so gaming does not become addictive",
  trap:"Listing dangers without saying how each is minimised — the question asks for the protections."},
 {q:"7(a)",head:"Weather station sensors",marks:3,topic:"Sensors and monitoring",
  question:"A school has a computerised weather station. State three sensors that could be used to collect data about the weather.",
  steps:["Name the quantity each sensor measures — temperature, humidity, wind, light, pressure."],
  answer:"• **Temperature sensor**\n• **Humidity (moisture) sensor**\n• **Wind speed sensor**",
  trap:"'Weather sensor' is not a sensor. Name what is measured."},
 {q:"7(b)",head:"Printer-only output vs monitor-only",marks:6,topic:"Output devices",
  question:"The weather station outputs data using a monitor and a printer. Discuss the advantages and disadvantages of only using a printer rather than only using a monitor.",
  steps:["Discuss = both sides. Aim for three advantages of the printer, then three disadvantages.","Think: hard copy and portability versus speed, cost and up-to-date data."],
  answer:"Advantages of printer only:\n• There is a **hard copy** of the data to refer back to\n• Students can **take the results away** and analyse them later\n• Printouts can be **annotated with a pen** and read anywhere, and many people can read them at once\nDisadvantages of printer only:\n• A monitor produces results **faster**, so printed data may not be **up to date**\n• Printing costs more because of **consumables** (paper and ink)\n• Printouts can be **lost or damaged**, and results are harder to manipulate or change",
  trap:"Six advantages and no disadvantages — 'discuss' caps one-sided answers, so always split the sides."},
 {q:"8(a)",head:"Internet vs world wide web",marks:6,topic:"Networks and the internet",
  question:"Describe the differences between the internet and the world wide web.",
  steps:["Split it: three points about the internet, three about the web.","Memorise the pair: internet = hardware/infrastructure, web = software/service on top."],
  answer:"• The **internet** is a **network of networks** — a global network\n• The internet is the **hardware / physical infrastructure**\n• The internet is used to **access** the world wide web\n• The **world wide web** is a **collection of websites**\n• The web is the **software layer** — a service that runs on the internet\n• The web is accessed through **browsers** and uses **HTTP**",
  trap:"Saying they are the same thing. The web is part of the internet, not another name for it."},
 {q:"8(b)",head:"Parts of a URL",marks:2,topic:"Networks and the internet",
  question:"Using words from a list (country, domain, filename, hyperlink, protocol, sub-domain, title, web), state what www.tawara.com and index.html are in the URL HTTPS://www.tawara.com/training/index.html.",
  steps:["Read the URL left to right: protocol, then the site's domain, then folders, then the file at the end."],
  answer:"• www.tawara.com — **domain**\n• index.html — **filename**",
  trap:"Calling www.tawara.com the 'website' or 'hyperlink' — the word from the list is domain."},
 {q:"9(a)",head:"How RFID reads a pet microchip",marks:3,topic:"RFID and data capture",
  question:"Pets must be fitted with a microchip. A vet can use RFID to read and display information about the pet. Describe how the information on the microchip is read by RFID.",
  steps:["Tell the story in order: reader moves over pet → radio waves activate chip → chip sends data back → reader reads it."],
  answer:"The vet **moves the RFID reader over the pet**. The reader **sends radio waves** to the microchip, which **activates** it. The microchip then **emits radio waves** carrying its data, and the **reader reads the data** and displays the pet's information.",
  trap:"Saying the chip is scanned like a barcode with light — RFID uses radio waves, and the chip has no battery of its own."},
 {q:"9(b)",head:"Benefits of pet microchips",marks:3,topic:"RFID and data capture",
  question:"Describe the benefits of using microchip technology in this way.",
  steps:["Compare with a collar tag: it cannot fall off, wear out, or be removed easily.","Add speed of reading and safety for the pet."],
  answer:"• The chip is **less likely to be lost or damaged** than a collar tag\n• It **lasts longer** because there is no wear and tear\n• The pet's details are **read quickly and easily**, and a chipped pet is less likely to be stolen",
  trap:"'It tracks the pet's location' — a microchip stores an ID number; it is not GPS tracking."},
 {q:"10(a)",head:"Other internal memory",marks:1,topic:"Computer hardware",
  question:"RAM is a type of internal memory in a computer. State one other type of internal memory.",
  steps:["RAM's partner inside the computer is ROM."],
  answer:"**ROM (read-only memory)**.",
  trap:"Hard disk / SSD — that is storage, not internal memory."},
 {q:"10(b)",head:"Characteristics of RAM",marks:3,topic:"Computer hardware",
  question:"State three characteristics of RAM.",
  steps:["Memorise the trio: temporary, volatile, read-and-write — plus what it holds."],
  answer:"• RAM stores data and instructions **currently in use**\n• It is **volatile** — contents are lost when power is switched off, so storage is **temporary**\n• It can be both **read from and written to**",
  trap:"'Permanent storage' describes ROM or a disk — RAM loses everything at switch-off."},
 {q:"11",head:"GUI vs dialogue-based interface",marks:6,topic:"User interfaces",
  question:"A computer system can use a graphical user interface or a dialogue based interface. Compare them, showing both similarities and differences.",
  steps:["Compare = similarities first, then differences. About three of each.","Differences work best as pairs: WIMP icons vs speech, touch vs microphone, intuitive vs must know commands."],
  answer:"Similarities:\n• Both are **user interfaces** that let the user interact with the computer\n• Both allow the user to **input and output data**\n• Neither requires typing in text commands\nDifferences:\n• A GUI uses a **WIMP** system (windows, icons, menus, pointers); a dialogue interface uses **speech recognition**\n• A GUI needs the user to **touch or click**; a dialogue interface needs a **microphone** and is hands-free\n• A GUI is **intuitive** and commands need not be memorised; dialogue commands must be known and spoken clearly, and can be affected by **background noise and accents**",
  trap:"Only listing differences — the question demands similarities too, and one-sided answers are capped."},
 {q:"12(a)",head:"Drawbacks of a university social-media group",marks:3,topic:"Social media",
  question:"The Principal of Tawara University is creating a social-media group for students. Describe three drawbacks of using social media for this purpose.",
  steps:["Keep it in context: a university group — outsiders joining, misinformation, distraction, bullying."],
  answer:"• People **not from the university** may gain access to the group\n• **Misinformation** can spread quickly among students\n• It can **distract students** from studying, and overuse can harm mental health or lead to cyberbullying",
  trap:"Generic points with no link to students or the university — context earns the marks."},
 {q:"12(b)",head:"Minimising risks on social media",marks:3,topic:"Social media",
  question:"Explain how students could minimise risks when using social media.",
  steps:["Three actions students control: privacy, what they share, and dealing with unwanted contact."],
  answer:"• Keep profiles **private** and do not share personal information\n• Know how to **block and report** unwanted users\n• Never arrange to **meet an unknown online contact** face to face, and respect other users' personal data",
  trap:"'Don't use social media' — the question asks how to use it more safely."},
 {q:"13(a)",head:"What a WLAN is",marks:2,topic:"Networks and the internet",
  question:"A WLAN is a type of network. Explain what is meant by a WLAN.",
  steps:["Expand the letters, then say how devices connect and where."],
  answer:"A WLAN is a **wireless local area network**: a group of connected devices that communicate using **radio transmissions**, usually within one building.",
  trap:"Just expanding the acronym with nothing else — add the radio/wireless idea for the second mark."},
 {q:"13(b)",head:"Benefits and drawbacks of a WLAN",marks:4,topic:"Networks and the internet",
  question:"State the benefits and drawbacks of using a WLAN.",
  steps:["Two benefits, two drawbacks — split the four marks evenly.","Benefits: sharing, easy connection, fewer cables. Drawbacks: security, interference, speed."],
  answer:"Benefits:\n• Devices can **share resources** such as printers and files\n• It is **easier and cheaper to connect devices**, with flexibility in where they are placed and fewer cables to trip over\nDrawbacks:\n• It is **less secure** than a wired LAN, as signals can be intercepted\n• **Interference** from objects can weaken the signal, and data transfer can be slower than a LAN",
  trap:"Four benefits and no drawbacks — 'benefits and drawbacks' needs both sides."},
 {q:"13(c)",head:"Other types of network",marks:2,topic:"Networks and the internet",
  question:"State two other types of computer network.",
  steps:["The network family: LAN, WAN, MAN — pick two that are not WLAN."],
  answer:"• **LAN** (local area network)\n• **WAN** (wide area network)",
  trap:"Writing WLAN again — it is in the question, so it earns nothing."}
 ]
};
};

SOLVED_LOADERS["0450"]=function(){
/* Solved data: Business Studies 0450 — own wording, checked vs official mark schemes. */
SOLVED_DATA["0450|2026|May/June|1|2"]={
 duration:"1 hour 30 minutes",totalMarks:80,
 strategy:[
  "80 marks, 90 minutes. Structure every time: define (2 strands), identify, outline = point + application to case, explain = point + application + analysis, evaluate = two sides + justified decision.",
  "Application marks: use case details (name, product, numbers) meaningfully in sentence, not copied list.",
  "Evaluation: decision must compare — 'most important because… whereas…' — no decision, no evaluation marks."
 ],
 cards:[
 {q:"1(a)",head:"Define bonus",marks:2,topic:"People in business",
  question:"Define 'bonus'.",
  steps:["Extra payment + for good performance/targets."],
  answer:"An **additional payment above basic pay** given as reward for **good work / achieving targets**.",
  trap:"'Extra pay' alone only 1 mark — say why given."},
 {q:"1(b)",head:"Two reasons people work",marks:2,topic:"People in business",
  question:"Identify two reasons why people work.",
  steps:["Money, security, satisfaction, social, esteem, self-actualisation."],
  answer:"• To **earn money** to pay for needs/wants and improve standard of living\n• For **job satisfaction / esteem** — feel valued and achieve potential",
  trap:"Two distinct reasons, first two only marked."},
 {q:"1(c)",head:"External recruitment advantages APL",marks:4,topic:"People in business",
  question:"Outline two advantages to APL (PLC, phones, 20,000 employees, 5 factories) of external recruitment.",
  steps:["Point+application each: new skills/ideas for phones; wider choice for PLC; no internal vacancy/conflict."],
  answer:"• Brings **new ideas/skills/experience** not available internally, helping APL improve its **mobile phones**\n• **Wider choice of applicants** for this large **public limited company**, increasing chance of best person for factories",
  trap:"Generic advantage without APL application loses half marks."},
 {q:"1(d)",head:"Two leadership styles",marks:6,topic:"People in business",
  question:"Explain two leadership styles APL managers could use.",
  steps:["Name style + application + explanation each."],
  answer:"**Autocratic:** managers make all decisions and tell workers what to do in **factories**; fast decisions and clear direction important with **20,000 employees**.\n**Democratic:** managers ask employees opinions before decisions about **phones**; involvement increases motivation and can produce better ideas.",
  trap:"Must name style; disadvantages not credited."},
 {q:"1(e)",head:"PLC advantages always greater?",marks:6,topic:"Business organisation",
  question:"Do advantages of PLC always outweigh disadvantages? Justify.",
  steps:["Adv: raise large finance sell shares public, limited liability, status/credit, continuity.","Dis: legal formalities/publish accounts, takeover risk, separation ownership/control, dividends.","Decide with comparison."],
  answer:"Advantage: PLC can **sell shares to public**, raising large finance to expand and gain economies of scale; **limited liability** protects owners personal assets. Disadvantage: **legal formalities and publishing accounts** cost time/money and reveal performance to competitors; **takeover risk** means original owners may lose control.\n**Decision:** Advantages usually greater for large business needing finance, because without funds expansion/competitiveness suffers, worth formalities — but not always: small firm valuing control/privacy may be better private.",
  trap:"'Always' invites nuance — evaluate both sides before decision."},
 {q:"2(a)",head:"Define entrepreneur",marks:2,topic:"Enterprise",
  question:"Define 'entrepreneur'.",
  steps:["Starts new business + takes risk/combines factors."],
  answer:"Person who **takes risk to start new business**, combining factors of production.",
  trap:"'Runs business' alone insufficient."},
 {q:"2(b)",head:"Define ecommerce",marks:2,topic:"Marketing",
  question:"Define 'ecommerce'.",
  steps:["Internet/online + buying/selling."],
  answer:"**Buying/selling goods/services online** using internet/apps.",
  trap:"'Using technology to sell' misses internet strand."},
 {q:"2(c)",head:"Using market research results",marks:4,topic:"Marketing",
  question:"Outline two ways Amina (start-up pens/paper, ecommerce) could use market research.",
  steps:["Identify needs/gap for pens/paper; decide price/demand/target/promotion."],
  answer:"• Identify **customer needs/preferences and gap in market** for **pens and paper**, deciding what stationery to sell\n• Estimate **demand/market size and target segment**, helping set price and quantity for **new start-up** selling via ecommerce",
  trap:"Link each way to Amina case."},
 {q:"2(d)",head:"Two advertising methods",marks:6,topic:"Marketing",
  question:"Explain two advertising methods for Amina products.",
  steps:["Method+application+explanation: social media low cost reach; website/pop-ups detailed info ecommerce."],
  answer:"**Social media:** suitable for **new business** as low cost, reaches many people quickly, can update offers for **pens/paper**.\n**Website/online pop-ups:** fits **ecommerce** selling, gives detailed product information/images and links directly to purchase.",
  trap:"Sales promotion (sponsorship, discounts) is not advertising."},
 {q:"2(e)",head:"Why businesses remain small",marks:6,topic:"Business size",
  question:"Explain two reasons business might remain small. Most important? Justify.",
  steps:["Owner choice/control/work-life; limited finance/low profit can't expand; small market/niche; competition.","Compare importance."],
  answer:"**Owner choice:** owner wants keep control, close customer relationships and better work-life balance, so deliberately does not expand. **Limited finance:** low profit/working capital means cannot afford expansion/reinvestment even if wanted.\n**Most important:** limited finance, because owner choice can change, but without funds business cannot buy equipment/premises or survive expansion costs — finance is binding constraint.",
  trap:"Evaluation must compare two reasons, not repeat them."},
 {q:"3(a)",head:"Current ratio calculation",marks:2,topic:"Finance",
  question:"BTV current assets $90m, current liabilities $120m. Current ratio.",
  steps:["CA/CL=90/120=0.75."],
  answer:"Current ratio = current assets ÷ current liabilities = 90 ÷ 120 = **0.75 : 1**",
  trap:"Below 1 means liquidity problem — show working."},
 {q:"3(b)",head:"External users of accounts",marks:2,topic:"Finance",
  question:"Identify two external users accounts.",
  steps:["Banks/lenders, suppliers, government, potential investors, customers, competitors."],
  answer:"• **Banks/lenders**\n• **Suppliers/creditors** (also government, potential investors)",
  trap:"Managers/employees are internal users."},
 {q:"3(c)",head:"Why quality important",marks:4,topic:"Operations",
  question:"Identify four reasons quality important.",
  steps:["Reputation, loyalty, sales, fewer returns/complaints, competitive advantage, higher price."],
  answer:"• Maintain **reputation/brand image**\n• Keep **customer loyalty** and repeat sales\n• Reduce **returns, rework and complaints** costs\n• Gain **competitive advantage** and charge higher prices",
  trap:"Four separate reasons, first four marked."},
 {q:"3(d)",head:"Flow production disadvantages BTV",marks:6,topic:"Operations",
  question:"Explain two disadvantages flow production for BTV cars, 16 factories.",
  steps:["Inflexible/customisation cars; breakdown stops line; high capital/storage; demotivation repetitive."],
  answer:"**Inflexible:** standardised **cars** with little customisation, so BTV less able respond to market changes, demand may fall.\n**Breakdown risk:** if one machine stops, whole line in **factory** halts, output lost and orders missed; high capital/storage costs also tie up finance.",
  trap:"Apply to cars/factories each point."},
 {q:"3(e)",head:"Why profit important",marks:6,topic:"Finance",
  question:"Explain two reasons profit important. Most important? Justify.",
  steps:["Source funds reinvest/expand; reward owners/dividends attract investors; measure success; survival.","Compare."],
  answer:"**Source of finance:** retained profit can be reinvested in new products/equipment without borrowing interest. **Reward for risk:** dividends return to shareholders, otherwise they invest elsewhere and share price/future finance suffer.\n**Most important:** source of finance for growth/survival, because without reinvestment business falls behind competitors, whereas dividends can be reduced temporarily.",
  trap:"Profit definition not credited — reasons + justification."},
 {q:"4(a)",head:"Define primary sector",marks:2,topic:"Business activity",
  question:"Define 'primary sector'.",
  steps:["Extraction raw materials/natural resources."],
  answer:"Business activity involving **extraction of raw materials / natural resources** from earth.",
  trap:"Examples alone (mining/farming) not definition."},
 {q:"4(b)",head:"Two economies of scale",marks:2,topic:"Business size",
  question:"Identify two economies of scale.",
  steps:["Purchasing, financial, managerial, technical, marketing."],
  answer:"• **Purchasing** economies\n• **Financial** economies (also managerial, technical, marketing)",
  trap:"'Bulk buying' description not name; internal/external too general."},
 {q:"4(c)",head:"Pressure groups influence BRK",marks:4,topic:"External influences",
  question:"Outline two ways pressure groups influence BRK copper MNC, external costs.",
  steps:["Boycott copper, publicity/social media, lobby government, protests/petitions/legal."],
  answer:"• Organise **customer boycott** / persuade buyers stop buying **copper**, cutting sales\n• Create **negative publicity** via social media/campaigns about **external costs** of mines, damaging reputation of multinational",
  trap:"Pressure groups cannot introduce laws themselves — they lobby."},
 {q:"4(d)",head:"MNC advantages BRK",marks:6,topic:"External influences",
  question:"Explain two advantages BRK being multinational, mines 15 countries.",
  steps:["Access raw materials/land, cheaper/skilled labour, new markets, spread risk, avoid tariffs/quotas, grants/tax."],
  answer:"**Access to resources/markets:** mines in **15 countries** give larger/stable copper supply and bigger sales markets. **Spread risk:** falling demand/prices in one country offset by sales elsewhere, stabilising revenue for this **primary sector** business; also avoids import tariffs/quotas.",
  trap:"Cheaper raw materials irrelevant — BRK extracts own copper."},
 {q:"4(e)",head:"External benefits",marks:6,topic:"External influences",
  question:"Explain two external benefits business might create. Most important? Justify.",
  steps:["Jobs/income local, infrastructure, training skills, supplier demand, tax revenue, improved environment/amenities.","Compare."],
  answer:"**Employment/income:** jobs raise local living standards and spending in other businesses. **Infrastructure/skills:** business may improve roads/transport and train workers, benefiting community and other firms long-term.\n**Most important:** employment, because income directly improves welfare and multiplies through local economy, whereas infrastructure benefits depend on continued use/maintenance.",
  trap:"External benefit = benefit to third parties, not profit to business itself."}
 ]
};
SOLVED_DATA["0450|2026|May/June|2|2"]={
 duration:"1 hour 30 minutes",totalMarks:80,
 strategy:[
  "Case study KE: PLC cooking pots/equipment, 10,000 employees, 20m units, $90m sales, competitive market, minimum wage, wants lean production.",
  "(a) 8 marks: point + application/explanation chains. (b) 12 marks: discuss ALL options in context + justified recommendation rejecting alternatives.",
  "Use appendix figures in every (b) answer — calculations labelled."
 ],
 cards:[
 {q:"1(a)",head:"Four ways measure size of KE",marks:8,topic:"Business size",
  question:"Explain four ways measure size KE.",
  steps:["Employees 10,000; value sales $90m; capital employed PLC; volume output 20m units."],
  answer:"• **Number employees:** KE employs **10,000 people**, large workforce\n• **Value of sales:** output worth **$90m per year**\n• **Capital employed:** as **public limited company**, large capital invested in factories/equipment\n• **Volume output:** produces **20 million cooking pots/units yearly**",
  trap:"Profit, number factories, type business not measures of size."},
 {q:"1(b)",head:"Primary research method choice",marks:12,topic:"Marketing",
  question:"Interviews vs focus groups vs questionnaires for new product. Which use? Justify.",
  steps:["Interviews detailed/explain but expensive/time/bias.","Focus groups qualitative interaction but dominated/bias/no stats.","Questionnaires cheap/fast/large quantitative but low response/no explanation.","Recommend questionnaires/focus groups with rejection."],
  answer:"**Interviews:** detailed likes/dislikes about cooking equipment, interviewer can explain questions improving reliability; but time-consuming/expensive and interviewer bias may distort designs.\n**Focus groups:** qualitative discussion/interaction reveals reasons behind opinions, questions explained; but expensive, dominated by strong voices, no numerical data for statistical analysis.\n**Questionnaires:** cheap, fast, large sample, quantitative data easily collated online about cooking habits; but low response, no interviewer to clarify, answers less detailed.\n**Recommendation: questionnaires.** KE sells mass-market pots in competitive market, needs large representative data quickly/cheaply to design to customer needs; interviews/focus groups too slow/costly and small samples may mislead.",
  trap:"Discuss all three + reject alternatives for top band."},
 {q:"2(a)",head:"Four roles of packaging",marks:8,topic:"Marketing",
  question:"Explain four roles packaging product.",
  steps:["Protect, brand image, eye-catching, information/legal, easy open/transport."],
  answer:"• **Protects product** from breakage/perishing in transport/storage\n• **Reinforces brand image** via colour/logo, recognition\n• **Eye-catching** attracts customers on shelf vs competitors\n• **Information** instructions, ingredients/allergens, legal requirements; also easy open/transport",
  trap:"Added value alone not credited — explain role."},
 {q:"2(b)",head:"Location A vs B second factory",marks:12,topic:"Operations",
  question:"Appendix: A land $100k, unemployment10%, near raw materials (20km), market80km, power cuts. B land $300k, unemployment5%, raw100km, market10km, no power cuts. Choose justify.",
  steps:["A cheap land/labour/recruitment/raw transport vs far market/power cuts.","B near market/reliable power/higher incomes vs expensive land/raw far hurts lean JIT.","Recommend B reliability or A cost with justification."],
  answer:"**Location A:** land only **$100,000 vs $300,000**, unemployment **10%** easier recruit and lower wages, near raw material supplier reducing delivery cost/time. But **80km from main market** raises distribution costs, and regular **power cuts interrupt production**, missing orders.\n**Location B:** only **10km from market** lower distribution/quicker delivery, **no power cuts** reliable output, lower unemployment 5% higher local incomes may buy KE products. But land **$300,000** high initial cost, raw materials **100km away** higher regular transport costs and poor for lean/JIT quick replenishment.\n**Recommendation: B.** Reliable production and market access protect sales/reputation long-term; extra land cost one-off, whereas power cuts at A repeatedly lose output/orders. Raw transport disadvantage manageable with planning.",
  trap:"Don't assume PLC has lots money — weigh costs."},
 {q:"3(a)",head:"Lean production advantages KE",marks:8,topic:"Operations",
  question:"Explain two advantages introducing lean production KE.",
  steps:["Less inventory JIT storage/working capital/cash flow cooking pots.","Less waste/defects quality reputation; Kaizen continuous improvement motivation/unit cost."],
  answer:"**Less inventory:** JIT orders components only when needed for **cooking pots**, reducing storage cost and working capital tied up, improving cash flow.\n**Less waste/defects:** Kaizen continuous improvements by employees reduce errors/returns, improving quality/reputation in **competitive market** and lowering unit costs, allowing competitive prices/higher profit.",
  trap:"Each advantage needs explanation chain + application."},
 {q:"3(b)",head:"Product A vs B calculations",marks:12,topic:"Finance",
  question:"A price$2 VC$0.50 FC$30k sales40k. B price$6 VC$3 FC$30k sales15k. Choose justify calculations.",
  steps:["Contribution A1.50 B3; BE A20k B10k; MoS A20k B5k; profit A30k B15k; GPM75/50 PM37.5/16.7."],
  answer:"**Product A:** contribution $2−$0.50=**$1.50**; break-even $30,000/$1.50=**20,000**; margin safety 40,000−20,000=**20,000**; revenue $80,000, total cost $50,000, profit **$30,000**; GPM **75%**, profit margin **37.5%**.\n**Product B:** contribution $6−$3=**$3**; break-even $30,000/$3=**10,000**; margin safety 15,000−10,000=**5,000**; revenue $90,000, total cost $75,000, profit **$15,000**; GPM **50%**, profit margin **16.7%**.\n**Recommendation: A.** Double profit, much larger margin safety lower risk, higher margins, lower $2 price suits competitive mass market. B lower break-even but forecast sales only 5,000 above it, riskier and half profit.",
  trap:"Label figures; recommendation compare not just list."},
 {q:"4(a)",head:"Training importance KE",marks:8,topic:"People in business",
  question:"Explain two reasons training employees important KE.",
  steps:["Motivation/productivity quality; flexible workforce cover absence, new technology lean."],
  answer:"**Productivity/quality:** skilled employees make fewer mistakes producing **cooking pots**, less waste/repair, better quality/customer satisfaction, lower unit costs.\n**Flexibility/motivation:** trained workers can move between tasks covering absence among **10,000 employees**, production continues; training motivates and enables new technology/lean methods.",
  trap:"Increased sales needs justification chain."},
 {q:"4(b)",head:"Ethical: suppliers vs fair wages",marks:12,topic:"Ethics",
  question:"Buying ethical suppliers vs paying fair wages (currently minimum wage). Best way justify.",
  steps:["Suppliers reputation/pressure groups vs higher cost/limited range/price.","Fair wages motivation/loyalty/quality vs wage cost price competitiveness.","Recommend fair wages internal impact."],
  answer:"**Ethical suppliers:** improves reputation, pressure groups less likely protest, ethical customers may buy more; but materials may cost more, range limited, raising prices in competitive low-price market.\n**Fair wages:** KE currently pays **minimum wage** to 10,000 employees; fair pay raises motivation, loyalty, lower turnover/recruitment costs, better quality cooking products. But wage bill rises significantly, may force price rises/reduce profit.\n**Recommendation: fair wages.** Directly benefits huge workforce, improves productivity/quality offsetting cost, and visible ethical stance; ethical suppliers alone leaves own employees on minimum wage, undermining credibility.",
  trap:"Fair wages ≠ everyone same wage."}
 ]
};
};

SOLVED_LOADERS["0452"]=function(){
/* Solved data: Accounting 0452 — own wording, checked vs official mark schemes. */
SOLVED_DATA["0452|2026|May/June|1|2"]={
 "duration": "1 hour 15 minutes",
 "totalMarks": 35,
 "strategy": [
  "35 MCQ. Show mini-working for calculations; watch debit/credit sides.",
  "Inventory lower of cost and NRV item by item. Capital expenditure includes delivery/installation, not insurance.",
  "Control accounts: sales = receivables/discount allowed; purchases = payables/discount received."
 ],
 "cards": [
  {
   "q": "1",
   "head": "Not bookkeeper task",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Not bookkeeper task?",
   "steps": [
    "Bookkeeper records/reconciles; dividend director decision."
   ],
   "answer": "**D recommending interim dividend**",
   "trap": "Bookkeeper records/reconciles; dividend director decision."
  },
  {
   "q": "2",
   "head": "Total liabilities Hussein",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Total liabilities Hussein?",
   "steps": [
    "Payables4500+other300+overdraft1400=6200. Receivables/assets excluded."
   ],
   "answer": "**B $6200**",
   "trap": "Payables4500+other300+overdraft1400=6200. Receivables/assets excluded."
  },
  {
   "q": "3",
   "head": "Depreciation expense ledger statements",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Depreciation expense ledger statements?",
   "steps": [
    "Expense income statement; balance b/d opposite side c/d, same figure."
   ],
   "answer": "**D 3 only**",
   "trap": "Expense income statement; balance b/d opposite side c/d, same figure."
  },
  {
   "q": "4",
   "head": "Returns 25 items list $40 trade discount15%",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Returns 25 items list $40 trade discount15%?",
   "steps": [
    "25×40×85%=850; seller issues credit note."
   ],
   "answer": "**A credit note $850**",
   "trap": "25×40×85%=850; seller issues credit note."
  },
  {
   "q": "5",
   "head": "Owner goods own use book prime entry",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Owner goods own use book prime entry?",
   "steps": [
    "Drawings/purchases adjustment non-cash journal."
   ],
   "answer": "**B general journal**",
   "trap": "Drawings/purchases adjustment non-cash journal."
  },
  {
   "q": "6",
   "head": "Restoring imprest petty cash",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Restoring imprest petty cash?",
   "steps": [
    "Top up spent amount to imprest float."
   ],
   "answer": "**B replace amount to fixed level regularly**",
   "trap": "Top up spent amount to imprest float."
  },
  {
   "q": "7",
   "head": "Trial balance correct statement",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Trial balance correct statement?",
   "steps": [
    "Does not prove no errors; some errors don't affect TB."
   ],
   "answer": "**D assists locating arithmetical errors**",
   "trap": "Does not prove no errors; some errors don't affect TB."
  },
  {
   "q": "8",
   "head": "Corrected trial balance total drawings wrong side",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Corrected trial balance total drawings wrong side?",
   "steps": [
    "Drawings debit2000 move: debit24500 credit24500."
   ],
   "answer": "**B $24,500**",
   "trap": "Drawings debit2000 move: debit24500 credit24500."
  },
  {
   "q": "9",
   "head": "Corrected profit draft9000 capital as sales4000 private repairs400",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Corrected profit draft9000 capital as sales4000 private repairs400?",
   "steps": [
    "9000-4000+400=5400."
   ],
   "answer": "**B $5400**",
   "trap": "9000-4000+400=5400."
  },
  {
   "q": "10",
   "head": "Suspense balance remains",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Suspense balance remains?",
   "steps": [
    "Uncleared suspense indicates unresolved difference."
   ],
   "answer": "**D still errors records**",
   "trap": "Uncleared suspense indicates unresolved difference."
  },
  {
   "q": "11",
   "head": "Update cash book bank charges",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Update cash book bank charges?",
   "steps": [
    "Charges reduce bank/cash book; unpresented cheques reconciliation only."
   ],
   "answer": "**C subtracted bank charges**",
   "trap": "Charges reduce bank/cash book; unpresented cheques reconciliation only."
  },
  {
   "q": "12",
   "head": "Bank statement balance April",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Bank statement balance April?",
   "steps": [
    "-600+7400-6200-180+450=870 credit."
   ],
   "answer": "**A $870 credit**",
   "trap": "-600+7400-6200-180+450=870 credit."
  },
  {
   "q": "13",
   "head": "Not sales ledger control account",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Not sales ledger control account?",
   "steps": [
    "Discount allowed sales; received purchases/payables."
   ],
   "answer": "**A discount received**",
   "trap": "Discount allowed sales; received purchases/payables."
  },
  {
   "q": "14",
   "head": "Capital expenditure machine",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Capital expenditure machine?",
   "steps": [
    "32000+delivery1800+installation wages1300; insurance revenue."
   ],
   "answer": "**C $35,100**",
   "trap": "32000+delivery1800+installation wages1300; insurance revenue."
  },
  {
   "q": "15",
   "head": "Why depreciation vehicle",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Why depreciation vehicle?",
   "steps": [
    "Matching cost to useful life."
   ],
   "answer": "**C spread cost over years used**",
   "trap": "Matching cost to useful life."
  },
  {
   "q": "16",
   "head": "Disposal machine 5000 40% reducing 2y sold1500",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Disposal machine 5000 40% reducing 2y sold1500?",
   "steps": [
    "NBV5000×0.6×0.6=1800; proceeds1500 loss300."
   ],
   "answer": "**A $300 loss**",
   "trap": "NBV5000×0.6×0.6=1800; proceeds1500 loss300."
  },
  {
   "q": "17",
   "head": "Prepaid rent1500 recording",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Prepaid rent1500 recording?",
   "steps": [
    "Remove prepaid from expense, asset debit b/d."
   ],
   "answer": "**D credit rent account carry down debit balance**",
   "trap": "Remove prepaid from expense, asset debit b/d."
  },
  {
   "q": "18",
   "head": "Dipak account Nov entry1270 balancing",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Dipak account Nov entry1270 balancing?",
   "steps": [
    "Sales3200 receipts1700+cash230+writeoff1270."
   ],
   "answer": "**C irrecoverable debt**",
   "trap": "Sales3200 receipts1700+cash230+writeoff1270."
  },
  {
   "q": "19",
   "head": "Closing inventory lower cost/NRV",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Closing inventory lower cost/NRV?",
   "steps": [
    "Paint875 + brushes750 lower each item."
   ],
   "answer": "**A $1625**",
   "trap": "Paint875 + brushes750 lower each item."
  },
  {
   "q": "20",
   "head": "Accountancy service business statements",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Accountancy service business statements?",
   "steps": [
    "No goods resale/credit sales goods; revenue income, no gross profit."
   ],
   "answer": "**C 2,3 and4 only**",
   "trap": "No goods resale/credit sales goods; revenue income, no gross profit."
  },
  {
   "q": "21",
   "head": "Cost of sales",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Cost of sales?",
   "steps": [
    "Opening20000+purchases86000-returns7000-closing22000."
   ],
   "answer": "**A $77,000**",
   "trap": "Opening20000+purchases86000-returns7000-closing22000."
  },
  {
   "q": "22",
   "head": "Prepaid insurance ending greater",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Prepaid insurance ending greater?",
   "steps": [
    "Expense=paid+opening prepaid-closing prepaid, so less than paid."
   ],
   "answer": "**C opening prepaid added amount paid**",
   "trap": "Expense=paid+opening prepaid-closing prepaid, so less than paid."
  },
  {
   "q": "23",
   "head": "Partnership appropriation account",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Partnership appropriation account?",
   "steps": [
    "Interest drawings and profit; loan interest income statement expense, capital not."
   ],
   "answer": "**D 3 and4**",
   "trap": "Interest drawings and profit; loan interest income statement expense, capital not."
  },
  {
   "q": "24",
   "head": "Rex current account",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Rex current account?",
   "steps": [
    "Net assets74000-fixed60000-Tee18000=-4000."
   ],
   "answer": "**B $4000 debit**",
   "trap": "Net assets74000-fixed60000-Tee18000=-4000."
  },
  {
   "q": "25",
   "head": "Shareholder max lose agreed shares",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Shareholder max lose agreed shares?",
   "steps": [
    "Liability limited unpaid share amount."
   ],
   "answer": "**B limited liability**",
   "trap": "Liability limited unpaid share amount."
  },
  {
   "q": "26",
   "head": "Equity increase60000 no dividends",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Equity increase60000 no dividends?",
   "steps": [
    "Reserve transfer within equity no change total."
   ],
   "answer": "**A profit60000 transfer reserve20000**",
   "trap": "Reserve transfer within equity no change total."
  },
  {
   "q": "27",
   "head": "Income expenditure club items",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Income expenditure club items?",
   "steps": [
    "Depreciation and café profit; furniture capital, prepaid rates excluded."
   ],
   "answer": "**C 2 and4**",
   "trap": "Depreciation and café profit; furniture capital, prepaid rates excluded."
  },
  {
   "q": "28",
   "head": "Subscriptions income expenditure",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Subscriptions income expenditure?",
   "steps": [
    "Received3000-opening outstanding420-closing prepaid280."
   ],
   "answer": "**A $2300**",
   "trap": "Received3000-opening outstanding420-closing prepaid280."
  },
  {
   "q": "29",
   "head": "Prime cost manufacturing",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Prime cost manufacturing?",
   "steps": [
    "Direct labour; depreciation/rent/supervisors overheads."
   ],
   "answer": "**B factory operatives wages**",
   "trap": "Direct labour; depreciation/rent/supervisors overheads."
  },
  {
   "q": "30",
   "head": "Credit sales incomplete records",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Credit sales incomplete records?",
   "steps": [
    "Receipts25000+closing receivables9000-opening6000."
   ],
   "answer": "**C $28,000**",
   "trap": "Receipts25000+closing receivables9000-opening6000."
  },
  {
   "q": "31",
   "head": "Current assets acid test",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Current assets acid test?",
   "steps": [
    "Inventory12000; liquid assets0.96×26000=24960; total36960."
   ],
   "answer": "**B $36,960**",
   "trap": "Inventory12000; liquid assets0.96×26000=24960; total36960."
  },
  {
   "q": "32",
   "head": "Not improve gross margin",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Not improve gross margin?",
   "steps": [
    "Carriage outwards below gross profit selling expense."
   ],
   "answer": "**D increase carriage outwards**",
   "trap": "Carriage outwards below gross profit selling expense."
  },
  {
   "q": "33",
   "head": "Businesses J K gross/profit margins",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Businesses J K gross/profit margins?",
   "steps": [
    "Expenses J18000 K27000."
   ],
   "answer": "**A J controlled expenses better**",
   "trap": "Expenses J18000 K27000."
  },
  {
   "q": "34",
   "head": "Wages due unpaid included principle",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Wages due unpaid included principle?",
   "steps": [
    "Match expense period incurred."
   ],
   "answer": "**B matching**",
   "trap": "Match expense period incurred."
  },
  {
   "q": "35",
   "head": "Relevance accounting policy",
   "marks": 1,
   "topic": "Accounting MCQ",
   "question": "Relevance accounting policy?",
   "steps": [
    "Relevant information decision-useful."
   ],
   "answer": "**C influence users decisions**",
   "trap": "Relevant information decision-useful."
  }
 ]
};
SOLVED_DATA["0452|2026|May/June|2|2"]={
 duration:"1 hour 45 minutes",totalMarks:100,
 strategy:[
  "100 marks, 5 questions ×20. Layout marks: correct side, label, figure — extraneous items lose marks.",
  "Control accounts: opening balances both sides possible; cash sales never in sales ledger control.",
  "Advice questions: points for + against + recommendation."
 ],
 cards:[
 {q:"1(a)(i)",head:"Sales account March",marks:3,topic:"Ledger accounts",
  question:"Opening sales82095, credit5750, cash bank1285. Transfer income statement.",
  steps:["Credit side all sales, debit income statement total."],
  answer:"Sales account — Credit: Balance b/d **$82,095**, Credit sales for month **$5,750**, Bank (cash sales) **$1,285**. Debit: Income statement **$89,130**.",
  trap:"Label 'credit sales for month' not just sales."},
 {q:"1(a)(ii)",head:"Sales returns account",marks:2,topic:"Ledger accounts",
  question:"Opening3460, returns319 transfer.",
  steps:["Debit returns, credit income statement."],
  answer:"Debit: Balance b/d **$3,460**, Returns in for month **$319**. Credit: Income statement **$3,779**.",
  trap:"Sales returns debit balance, transferred credit side."},
 {q:"1(b)(i)",head:"Sales ledger control account",marks:9,topic:"Control accounts",
  question:"Opening Dr6145 Cr250, credit sales5750, returns319, bank3755, discount48, irrecoverable465, contra926, closing credit250.",
  steps:["Debit opening+sales+closing credit; credit opening+returns+bank+discount+irrecoverable+contra+closing debit balancing."],
  answer:"Debit: Balance b/d **6,145**, Sales **5,750**, Balance c/d **250** =12,145\nCredit: Balance b/d **250**, Sales returns **319**, Bank **3,755**, Discount allowed **48**, Irrecoverable debts **465**, Contra **926**, Balance c/d **6,382** =12,145\n1 Apr: Balance b/d debit **6,382**, credit **250**",
  trap:"Cash sales excluded; both opening/closing balances shown."},
 {q:"1(b)(ii)",head:"Contra concept",marks:1,topic:"Accounting concepts",
  question:"Concept recording contra sales/purchases ledger.",
  steps:["Duality double entry."],
  answer:"**Duality** concept",
  trap:"Not matching/prudence."},
 {q:"1(c)",head:"Advise discount 5% + interest overdue",marks:5,topic:"Receivables",
  question:"Increase discount allowed 3% to5% within7d, interest2%/month over28d. For/against recommendation.",
  steps:["For quicker pay, fewer irrecoverable, interest income, low uptake now.","Against profit cost discount, customers leave, can't pay interest, relationship, no incentive 8-28d."],
  answer:"For: customers pay quicker, irrecoverable debts fall, interest income increases profit, current discount uptake low. Against: discount expense reduces profit, customers may switch supplier/no interest, those unable pay won't pay interest, relationship deteriorates, no incentive pay between 8–28 days.\n**Recommendation:** trial increase discount but caution interest, monitor uptake/bad debts — benefit cash flow likely outweigh if irrecoverable fall.",
  trap:"Need for+against before recommendation mark."},
 {q:"2(a)",head:"Manufacturing account Bennu",marks:10,topic:"Manufacturing accounts",
  question:"Raw opening9375 purchases106345 carriage4300 closing9120, direct wages58400, overheads rent/ins16000 3/4, power8890, cleaning7250+250 accrual 3/4, supervisor21000, depreciation20% NBV95000-34200, WIP8260/8295.",
  steps:["Raw consumed110900 prime169300 overheads59675 total228975 +WIP net -35 production228940."],
  answer:"Cost raw materials consumed: 9,375+106,345+4,300−9,120=**110,900**\nDirect wages **58,400** → Prime cost **169,300**\nFactory overheads: rent/insurance 12,000 + power 8,890 + cleaning 5,625 + supervisor 21,000 + depreciation 12,160 = **59,675**\nTotal 228,975 + opening WIP 8,260 − closing WIP 8,295 = **Cost of production $228,940**",
  trap:"Office staff excluded; cleaning accrual before apportion."},
 {q:"2(b)",head:"Trading section income statement",marks:5,topic:"Manufacturing accounts",
  question:"Revenue382640, finished opening12450 production228940 purchases finished1721 closing13200.",
  steps:["Cost sales229911 gross152729."],
  answer:"Revenue **382,640**\nCost sales: 12,450+228,940+1,721−13,200=**229,911**\nGross profit **$152,729**",
  trap:"Purchases finished goods in trading, raw in manufacturing."},
 {q:"2(c)",head:"Gross margin + inventory turnover",marks:5,topic:"Ratios",
  question:"Gross margin and inventory turnover 2dp.",
  steps:["152729/382640=39.91%; cost sales229911/average finished12825=17.93."],
  answer:"Gross margin =152,729/382,640×100=**39.91%**\nInventory turnover =229,911/((12,450+13,200)/2)=**17.93 times**",
  trap:"Average inventory, % and 2dp."},
 {q:"3(a)",head:"Correct six errors journal entries",marks:11,topic:"Correction of errors",
  question:"Errors2-6 entries debit/credit.",
  steps:["Overcast purchases suspense/purchases; omitted charges; sales returns wrong credit double; reversal double; bank underrecorded suspense."],
  answer:"2 Purchases journal overcast50: **Dr Suspense50 Cr Purchases50**\n3 Bank charges omitted49: **Dr Bank charges49 Cr Bank49**\n4 Sales returns36 credited purchases returns: **Dr Sales returns36, Dr Purchases returns36 Cr Suspense72**\n5 Payment purchases215 reversed: **Dr Purchases430 Cr Bank430**\n6 Cash sale525 bank recorded252: **Dr Bank273 Cr Suspense273**",
  trap:"Reversal/wrong account corrections double amount."},
 {q:"3(b)",head:"Error5 type",marks:1,topic:"Correction of errors",
  question:"Bank payment debited bank credited purchases type.",
  steps:["Complete reversal."],
  answer:"**Error of complete reversal**",
  trap:"Both entries wrong sides."},
 {q:"3(c)",head:"Suspense account",marks:4,topic:"Correction of errors",
  question:"Prepare suspense original difference balancing.",
  steps:["Debit purchases50 + difference295; credit sales/purchases returns72+bank273 total345."],
  answer:"Debit: Difference on trial balance **295**, Purchases **50** =345\nCredit: Sales returns **36**, Purchases returns **36**, Bank **273** =345",
  trap:"Original difference balancing figure."},
 {q:"3(d)",head:"Cash book bank correction",marks:4,topic:"Correction of errors",
  question:"Update bank account balance. Opening credit410 implied.",
  steps:["Debit suspense273+balance c/d616; credit balance b/d410+charges49+purchases430."],
  answer:"Debit: Suspense **273**, Balance c/d **616** =889\nCredit: Balance b/d **410**, Bank charges **49**, Purchases **430** =889\n1 May Balance b/d **$616 debit**",
  trap:"Opening overdraft credit side."},
 {q:"4(a)",head:"Straight line + no doubtful debts provision",marks:2,topic:"Company accounts",
  question:"Reason straight-line fixtures; reason no provision doubtful debts.",
  steps:["Even use/consistency/easy; receivables low/cash sales/pay on time/no irrecoverable."],
  answer:"(i) Fixtures benefit **evenly over years** / consistency / easy calculate.\n(ii) Receivables **low $575**, most sales cash/customers pay on time, no irrecoverable debts expected.",
  trap:"One reason each."},
 {q:"4(b)",head:"Statement financial position Jay KL",marks:8,topic:"Company accounts",
  question:"Property108000 fixtures11420 inventory6350 receivables575 prepaid260 overdraft1740 payables3820 loan5000 interest due375 debentures10000 shares ordinary65000 pref10000 reserve6500 retained24170.",
  steps:["NCA119420 CA7185 total126605 equity105670 NCL15000 CL5935."],
  answer:"Non-current assets: property108,000+fixtures11,420=**119,420**\nCurrent assets: inventory6,350+receivables575+other receivables260=**7,185** Total assets **126,605**\nEquity: ordinary65,000+preference10,000+general reserve6,500+retained24,170=**105,670**\nNon-current liabilities: loan5,000+debentures10,000=**15,000**\nCurrent liabilities: payables3,820+other payables375+overdraft1,740=**5,935** Total equity/liabilities **126,605**",
  trap:"Interest due current liability; prepaid current asset."},
 {q:"4(c)",head:"Working capital, capital employed, ROCE",marks:5,topic:"Ratios",
  question:"Calculate WC, CE, ROCE profit11870 interest loan375 debenture1000.",
  steps:["WC7185-5935=1250 CE105670+15000=120670 ROCE13245/120670=10.98."],
  answer:"Working capital =7,185−5,935=**$1,250**\nCapital employed =105,670+15,000=**$120,670**\nROCE =(11,870+375+1,000)/120,670×100=**10.98%**",
  trap:"Add back interest finance costs to profit."},
 {q:"4(d)",head:"Issue ordinary shares new fixtures advice",marks:5,topic:"Company accounts",
  question:"For/against issuing ordinary shares fund fixtures/sign recommendation.",
  steps:["For large permanent no interest/dividend optional sign sales.","Against dilution control dividend expectation sale uncertainty profit not guaranteed."],
  answer:"For: raise large permanent capital, no repayment/interest, dividends optional, new sign/fixtures attract customers sales/profit. Against: control diluted voting, shareholders expect dividends, shares may not sell, fixtures may not improve profit.\n**Recommendation:** issue if projected sales return exceeds dilution/dividend cost; otherwise retained earnings/loan preserve control.",
  trap:"For+against+recommendation."},
 {q:"5(a)",head:"Purchases returns incomplete records",marks:3,topic:"Incomplete records",
  question:"Paid payables43190 closing owed3610 returns10% credit purchases. Returns?",
  steps:["Credit purchases-returns=46800, returns=46800/9=5200 purchases52000."],
  answer:"Payments+closing payable =43,190+3,610=46,800 =90% credit purchases. Credit purchases=52,000, returns 10%=**$5,200**",
  trap:"Returns 10% purchases, net 90%."},
 {q:"5(b)",head:"Inventory valuation Amber",marks:4,topic:"Inventory",
  question:"X76 cost47 NRV72; Y12 cost21 NRV28 repack96 total; Z9 damaged nil.",
  steps:["X3572 Y336-96=240 Z0 total3812 lower cost/NRV net."],
  answer:"X 76×47=**3,572**; Y (12×28)−96=**240**; Z **nil**; Total inventory **$3,812**",
  trap:"NRV less completion costs; damaged nil."},
 {q:"5(c)",head:"Income statement Amber",marks:8,topic:"Incomplete records",
  question:"Sales2500/wk26 +1800/wk26; purchases cash13000 credit52000 returns5200 closing3812; wages14300 general2750 rent/ins7767 prepaid insurance945×6/15.",
  steps:["Revenue111800 COS55988 GP55812 expenses24439 profit31373."],
  answer:"Revenue (2,500+1,800)×26=**111,800**\nCost sales: purchases65,000−returns5,200−closing inventory3,812=**55,988** Gross profit **55,812**\nExpenses: wages14,300+general2,750+rent/insurance(7,767−378=7,389)=**24,439**\nProfit year **$31,373**",
  trap:"Insurance prepaid 6 months of15 Jul25-Sep26 beyond Mar26."},
 {q:"5(d)",head:"Offer Jasper partnership advice",marks:5,topic:"Partnerships",
  question:"Two advantages two disadvantages Jasper 50% profit recommendation.",
  steps:["Ideas sales falling capital share risk/workload retention.","Share profit50% > wage, lose control conflict disagreement."],
  answer:"Advantages: Jasper ideas may increase sales/profit especially revenue fell second half; may bring capital, share risks/workload/losses, less likely leave. Disadvantages: Amber shares **50% profit** likely more than current wage, loses sole control, conflicts over ideas/decisions.\n**Recommendation:** offer only with partnership agreement and profit share reflecting capital/contribution; 50% may be excessive initially.",
  trap:"Exactly two each + recommendation."}
 ]
};
};

SOLVED_LOADERS["0455"]=function(){
/* Solved data: Economics 0455 — own wording, checked vs official mark schemes. */
SOLVED_DATA["0455|2026|May/June|1|2"]={
 "duration": "45 minutes",
 "totalMarks": 30,
 "strategy": [
  "30 MCQ, 45 minutes — 1.5 min each. Eliminate two options first.",
  "Calculations: PED, disposable income, ATC, unemployment rate, recession two quarters.",
  "Movement along curve = own price; shift = other factor."
 ],
 "cards": [
  {
   "q": "1",
   "head": "Free good example",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Free good example?",
   "steps": [
    "Free good abundant no opportunity cost; others use scarce resources."
   ],
   "answer": "**C sunshine powering solar farm**",
   "trap": "Free good abundant no opportunity cost; others use scarce resources."
  },
  {
   "q": "2",
   "head": "Reward for capital",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Reward for capital?",
   "steps": [
    "Land rent, labour wages, capital interest, enterprise profit."
   ],
   "answer": "**A interest**",
   "trap": "Land rent, labour wages, capital interest, enterprise profit."
  },
  {
   "q": "3",
   "head": "Opportunity cost leisure vs earnings Y to X",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Opportunity cost leisure vs earnings Y to X?",
   "steps": [
    "More leisure, earnings fall by $20 — next best forgone."
   ],
   "answer": "**A $20**",
   "trap": "More leisure, earnings fall by $20 — next best forgone."
  },
  {
   "q": "4",
   "head": "Macroeconomic aim",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Macroeconomic aim?",
   "steps": [
    "Whole economy aim; others micro/individual."
   ],
   "answer": "**B inflation target 2%**",
   "trap": "Whole economy aim; others micro/individual."
  },
  {
   "q": "5",
   "head": "Tea demand shift D1 to D2 right",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Tea demand shift D1 to D2 right?",
   "steps": [
    "Coffee substitute dearer, switch to tea demand rises. Sugar complement would reduce."
   ],
   "answer": "**C increase price of coffee**",
   "trap": "Coffee substitute dearer, switch to tea demand rises. Sugar complement would reduce."
  },
  {
   "q": "6",
   "head": "Extension of supply",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Extension of supply?",
   "steps": [
    "Movement along supply curve due own price; costs shift curve."
   ],
   "answer": "**D increase price of good**",
   "trap": "Movement along supply curve due own price; costs shift curve."
  },
  {
   "q": "7",
   "head": "PED cigarettes -0.5 reduce consumption 10%",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "PED cigarettes -0.5 reduce consumption 10%?",
   "steps": [
    "%ΔP=%ΔQ/PED=10/0.5=20."
   ],
   "answer": "**D price rise 20%**",
   "trap": "%ΔP=%ΔQ/PED=10/0.5=20."
  },
  {
   "q": "8",
   "head": "Good not causing market failure",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Good not causing market failure?",
   "steps": [
    "Demerit/merit/public goods cause failure."
   ],
   "answer": "**B free good**",
   "trap": "Demerit/merit/public goods cause failure."
  },
  {
   "q": "9",
   "head": "Maximum price medicine lowered P1 to P2",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Maximum price medicine lowered P1 to P2?",
   "steps": [
    "Lower price movement along demand, excess demand rises."
   ],
   "answer": "**C increase quantity demanded**",
   "trap": "Lower price movement along demand, excess demand rises."
  },
  {
   "q": "10",
   "head": "Rice price $0.50 to $0.75 function money",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Rice price $0.50 to $0.75 function money?",
   "steps": [
    "Money measures/compares value in prices."
   ],
   "answer": "**B unit of account**",
   "trap": "Money measures/compares value in prices."
  },
  {
   "q": "11",
   "head": "Save 10% disposable income",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Save 10% disposable income?",
   "steps": [
    "Income20000-tax5000-other3000=12000 disposable;10%=1200."
   ],
   "answer": "**C $1200**",
   "trap": "Income20000-tax5000-other3000=12000 disposable;10%=1200."
  },
  {
   "q": "12",
   "head": "Non-wage factor lawyer to teacher",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Non-wage factor lawyer to teacher?",
   "steps": [
    "Holidays non-wage; earnings/tax wage factors."
   ],
   "answer": "**A amount holidays**",
   "trap": "Holidays non-wage; earnings/tax wage factors."
  },
  {
   "q": "13",
   "head": "Labour productivity index rising",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Labour productivity index rising?",
   "steps": [
    "Skills raise output per hour."
   ],
   "answer": "**B workforce more skilled**",
   "trap": "Skills raise output per hour."
  },
  {
   "q": "14",
   "head": "Inputs rise less than output doubles",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Inputs rise less than output doubles?",
   "steps": [
    "Inputs +50%, output +100%, average cost falls."
   ],
   "answer": "**B economies of scale**",
   "trap": "Inputs +50%, output +100%, average cost falls."
  },
  {
   "q": "15",
   "head": "Lowest average total cost",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Lowest average total cost?",
   "steps": [
    "ATC:70,50,40,50 lowest 30."
   ],
   "answer": "**C output 30**",
   "trap": "ATC:70,50,40,50 lowest 30."
  },
  {
   "q": "16",
   "head": "Competitive market not monopoly",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Competitive market not monopoly?",
   "steps": [
    "Monopoly one seller barriers."
   ],
   "answer": "**A many sellers**",
   "trap": "Monopoly one seller barriers."
  },
  {
   "q": "17",
   "head": "International role government",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "International role government?",
   "steps": [
    "Trade international; health/tax/education domestic."
   ],
   "answer": "**B negotiate free trade deals support exporters**",
   "trap": "Trade international; health/tax/education domestic."
  },
  {
   "q": "18",
   "head": "Help unemployed conflicting anti-inflation",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Help unemployed conflicting anti-inflation?",
   "steps": [
    "Raises demand/spending inflationary."
   ],
   "answer": "**D raising benefits**",
   "trap": "Raises demand/spending inflationary."
  },
  {
   "q": "19",
   "head": "Tax 20% low 45% high earners",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Tax 20% low 45% high earners?",
   "steps": [
    "Rate rises with income."
   ],
   "answer": "**B progressive**",
   "trap": "Rate rises with income."
  },
  {
   "q": "20",
   "head": "Monetary policy example",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Monetary policy example?",
   "steps": [
    "Central bank interest/money supply; tax/spending fiscal."
   ],
   "answer": "**D increasing interest rates**",
   "trap": "Central bank interest/money supply; tax/spending fiscal."
  },
  {
   "q": "21",
   "head": "Education/training competitiveness decrease",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Education/training competitiveness decrease?",
   "steps": [
    "Productivity/exports improve deficit falls."
   ],
   "answer": "**A current account deficit**",
   "trap": "Productivity/exports improve deficit falls."
  },
  {
   "q": "22",
   "head": "Recession quarter GDP 100,101,99,98",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Recession quarter GDP 100,101,99,98?",
   "steps": [
    "Two consecutive quarters fall Q3+Q4."
   ],
   "answer": "**D quarter 4**",
   "trap": "Two consecutive quarters fall Q3+Q4."
  },
  {
   "q": "23",
   "head": "Unemployment rate",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Unemployment rate?",
   "steps": [
    "Labour force25+5+3=33;3/33=9.09%. Sick inactive excluded."
   ],
   "answer": "**A 9.09%**",
   "trap": "Labour force25+5+3=33;3/33=9.09%. Sick inactive excluded."
  },
  {
   "q": "24",
   "head": "Deflation start inflation 4,2,-2,-1",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Deflation start inflation 4,2,-2,-1?",
   "steps": [
    "Negative inflation first 2021."
   ],
   "answer": "**C 2021**",
   "trap": "Negative inflation first 2021."
  },
  {
   "q": "25",
   "head": "Not cause absolute poverty",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Not cause absolute poverty?",
   "steps": [
    "Benefits alleviate poverty."
   ],
   "answer": "**D state benefits**",
   "trap": "Benefits alleviate poverty."
  },
  {
   "q": "26",
   "head": "Greater in low-income economy",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Greater in low-income economy?",
   "steps": [
    "Higher birth rates/family size."
   ],
   "answer": "**D number children average family**",
   "trap": "Higher birth rates/family size."
  },
  {
   "q": "27",
   "head": "Disadvantage national specialisation",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Disadvantage national specialisation?",
   "steps": [
    "Dependence narrow exports vulnerable."
   ],
   "answer": "**C increased exposure external shocks**",
   "trap": "Dependence narrow exports vulnerable."
  },
  {
   "q": "28",
   "head": "Not associated globalisation",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Not associated globalisation?",
   "steps": [
    "Globalisation reduces barriers."
   ],
   "answer": "**C more effective tariff barriers**",
   "trap": "Globalisation reduces barriers."
  },
  {
   "q": "29",
   "head": "Fixed exchange rate",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Fixed exchange rate?",
   "steps": [
    "Pegged value."
   ],
   "answer": "**D currency fixed against another currency**",
   "trap": "Pegged value."
  },
  {
   "q": "30",
   "head": "Current account deficit immediate increase",
   "marks": 1,
   "topic": "Economics MCQ",
   "question": "Current account deficit immediate increase?",
   "steps": [
    "Demand for domestic output/jobs falls; currency depreciates."
   ],
   "answer": "**D unemployment rate**",
   "trap": "Demand for domestic output/jobs falls; currency depreciates."
  }
 ]
};
SOLVED_DATA["0455|2026|May/June|2|2"]={
 duration:"2 hours",totalMarks:90,
 strategy:[
  "Q1 compulsory 30 marks + choose THREE of Q2–Q5 (20 each) = 90. Cards below cover all four options so you can revise any choice.",
  "Refer to source data with figures in Q1. Analyse = chains of cause-effect. Discuss = both sides developed + evaluation/conclusion.",
  "Diagram: label axes/curves, shift correct curve, show new price/quantity."
 ],
 cards:[
 {q:"1(a)",head:"Current account surplus % GDP",marks:1,topic:"International trade",
  question:"Kuwait surplus $64bn, GDP $160bn. Percentage?",
  steps:["64/160×100=40%."],
  answer:"64 ÷ 160 × 100 = **40%**",
  trap:"Use surplus/GDP, not reverse."},
 {q:"1(b)",head:"Trade in services items",marks:2,topic:"International trade",
  question:"Two items in Kuwait trade in services.",
  steps:["Ship insurance, financial advice. Oil/equipment goods."],
  answer:"• **Ship insurance**\n• **Financial advice/services from banks**",
  trap:"Oil and electrical equipment are goods, not services."},
 {q:"1(c)",head:"Opportunity cost exporting",marks:2,topic:"Basic economic problem",
  question:"Explain opportunity cost exporting products.",
  steps:["Exports not available domestic consumption; next best forgone."],
  answer:"Exported products **cannot be consumed in Kuwait**; opportunity cost is domestic consumption/use forgone to earn export income/employment.",
  trap:"Define in context, not generic only."},
 {q:"1(d)",head:"High living standards Kuwait",marks:4,topic:"Living standards",
  question:"Two reasons living standards high Kuwait.",
  steps:["High income/GDP, long life expectancy, good education/healthcare, cheap products."],
  answer:"• **High income** oil exports/current surplus fund good **education and healthcare**, raising life expectancy\n• **Cheaper prices** jeans/internet than Europe/US means income buys more goods/services, higher real living standards",
  trap:"Reason + explanation each."},
 {q:"1(e)",head:"Indirect tax jeans diagram",marks:4,topic:"Market failure and government",
  question:"Draw demand/supply increase indirect tax jeans effect.",
  steps:["Supply shifts left/up, price rises, quantity falls, demand unchanged."],
  answer:"Diagram: price vertical, quantity horizontal, demand D downward, supply S upward. Indirect tax shifts **supply left/up to S+tax**, equilibrium **price rises, quantity traded falls**. Demand curve does not shift.",
  trap:"Tax shifts supply, not demand; label new equilibrium."},
 {q:"1(f)",head:"Unemployment vs youth unemployment relationship",marks:5,topic:"Unemployment",
  question:"Analyse relationship table Argentina6.8/30, Australia3.7/10.8, Bahamas10.1/30.5, Eswatini22.6/51, Jordan19.2/40.5, Kuwait2.2/25.5.",
  steps:["Positive correlation, youth always higher, roughly 2-11x, exceptions Kuwait ratio high, Eswatini highest both."],
  answer:"**Positive relationship:** countries higher overall unemployment generally higher youth unemployment — Eswatini highest both 22.6%/51%, Australia low 3.7%/10.8%. Youth rate **always much higher** than overall in every country, e.g. Kuwait 25.5% vs 2.2% over 11 times, because young lack experience/skills and last hired/first fired. Kuwait exception to scale: very low overall but relatively high youth rate.",
  trap:"Use figures comparisons, not just 'positive'."},
 {q:"1(g)",head:"Public to private sector benefit workers?",marks:6,topic:"Labour market",
  question:"Discuss workers benefit moving public to private sector.",
  steps:["Benefit higher wages/training/conditions/promotion; not job security/pensions/union/wages public.","Evaluate depends skills/sector."],
  answer:"Benefit: private wages may be higher for skilled/high-tech workers, more training/promotion, better conditions/rewards raise living standards. Not benefit: public sector often greater **job security, pensions, union protection**, predictable hours; private risk redundancy, weaker conditions, lower wages for some.\n**Evaluation:** depends worker skills and private job offered; high-skilled youth may gain, risk-averse/low-skilled may lose security outweighing pay.",
  trap:"Both sides + conclusion for discuss."},
 {q:"1(h)",head:"New port benefit economy?",marks:6,topic:"Externalities",
  question:"Discuss new port Mubarak Al-Kabeer benefit economy.",
  steps:["Jobs youth, lower transport cost, trade/tourism/investment, imports choice.","Pollution noise/water/air wildlife tourism, opportunity cost land, imports worsen CA, structural unemployment.","Evaluate net depends external costs managed."],
  answer:"Benefit: construction/port **jobs especially youth**, lower sea transport costs, more trade/investment/tourism, cheaper imports/consumer choice, GDP/tax revenue rise. Harm: **noise/water/air pollution**, wildlife damage on tourist Boubyan Island reducing tourism, negative externalities; **opportunity cost** land/resources could fund education/health; imports may worsen current account.\n**Evaluation:** likely benefit if jobs/trade gains exceed environmental costs and pollution controlled; otherwise social costs outweigh private gains.",
  trap:"External costs + opportunity cost key evaluation."},
 {q:"2(a)",head:"Miner disadvantages",marks:2,topic:"Labour market",
  question:"Two disadvantages working miner.",
  steps:["Danger/health, poor conditions, low pay, remote."],
  answer:"• **Dangerous/health risks** accidents, dust disease\n• **Poor/difficult working conditions**, hard physical work (possibly low pay)",
  trap:"Two distinct."},
 {q:"2(b)",head:"Unemployment measurement inaccurate",marks:4,topic:"Unemployment",
  question:"Explain why government measurement unemployment inaccurate.",
  steps:["Claimant count excludes non-claimants/includes working claimants; LFS sampling/hidden unemployment/underemployment."],
  answer:"**Claimant count** misses unemployed not claiming benefits and may include some working/fraudulent claimants. **Labour Force Survey** sampling errors, people may not respond/misreport; hidden unemployment discouraged workers and underemployment part-time wanting full-time not counted fully.",
  trap:"Name methods + flaw each."},
 {q:"2(c)",head:"Why MNC close mine host country",marks:6,topic:"Firms",
  question:"Analyse why MNC may close mine host country.",
  steps:["Demand fall/competition, costs wages/tax rise, deposits exhausted, regulation/pressure, instability, exchange appreciation."],
  answer:"Demand for mineral may fall or competition lower price/revenue; production costs rise wages, energy, corporate tax, regulations/environmental pressure reducing profit; deposits **run out**; political instability, labour shortage, adverse weather disrupt; host currency appreciation makes exports dearer. Closure cuts losses, relocate to cheaper/richer deposits.",
  trap:"Chains to profit/viability, not list only."},
 {q:"2(d)",head:"Larger tertiary sector development?",marks:8,topic:"Economic development",
  question:"Discuss larger tertiary sector increase economic development.",
  steps:["Skilled high pay services GDP/HDI education/health; low pay hospitality inequality external costs neglect primary/secondary.","Evaluate type services."],
  answer:"For: services include finance, education, healthcare, ICT highly skilled/high paid, raise GDP, employment, HDI, productivity, tax revenue. Against: many tertiary jobs hospitality/retail low paid, low productivity, poor conditions, inequality urban/rural; neglecting primary/secondary may increase import dependence, lose export earnings/food security; tourism external costs pollution.\n**Evaluation:** development rises if high-value services expand with education/infrastructure; mere shift to low-productivity services may not improve living standards.",
  trap:"Development broader than GDP — HDI/living standards."},
 {q:"3(a)",head:"Fall in inflation rate meaning",marks:2,topic:"Inflation",
  question:"State meant fall inflation rate (105% to 850% context).",
  steps:["Prices still rising but slower rate; disinflation not deflation."],
  answer:"General price level **still rising, but at slower percentage rate** than before.",
  trap:"Not prices falling — that is deflation."},
 {q:"3(b)",head:"Why households save commercial bank",marks:4,topic:"Money and banking",
  question:"Two reasons households save commercial bank.",
  steps:["Interest grow funds, safety, future purchases, access services."],
  answer:"• Earn **interest**, growing savings for future spending\n• **Safe/secure** place vs cash at home, build funds for expensive items/emergencies, easy access payments",
  trap:"Reason+explanation."},
 {q:"3(c)",head:"Exchange rate fall causes inflation",marks:6,topic:"International trade",
  question:"Analyse fall foreign exchange rate cause inflation.",
  steps:["Import prices rise cost-push, export prices fall demand rises demand-pull, domestic substitutes demand, wage demands."],
  answer:"Depreciation makes **imports dearer** in domestic currency, firms costs rise pass to prices cost-push inflation; imported consumer goods directly dearer. Exports cheaper abroad, demand for exports/domestic substitutes rises, aggregate demand increases **demand-pull inflation** if supply constrained. Workers demand higher wages to maintain living standards, further cost-push.",
  trap:"Say demand-pull/cost-push explicitly."},
 {q:"3(d)",head:"Reduction bank lending harm economy?",marks:8,topic:"Money and banking",
  question:"Discuss reduction bank lending harm economy.",
  steps:["Firms investment/costs closure unemployment demand fall households consumption productivity.","Benefits inflation debt imports current account stability.","Evaluate context high inflation Zimbabwe."],
  answer:"Harm: firms cannot borrow invest/cover costs, expansion/output/employment fall; households cut consumption durables/housing; productivity/GDP fall, government borrowing constrained. Benefit: reduces demand-pull inflation, household/firm debt, import demand improving current account, prevents speculative borrowing foreign currency.\n**Evaluation:** in Zimbabwe 850% inflation, temporary lending cut may stabilise prices/currency, but prolonged blanket stop harms growth/jobs; targeted lending controls better.",
  trap:"Use context inflation/speculation."},
 {q:"4(a)",head:"Economic good characteristics",marks:2,topic:"Basic economic problem",
  question:"Two characteristics economic good.",
  steps:["Scarce resources, opportunity cost, limited supply relative demand, price."],
  answer:"• Uses **scarce resources** to produce, has **opportunity cost**\n• **Limited supply relative to demand**, commands price",
  trap:"Not free good abundant."},
 {q:"4(b)",head:"Demand cakes increase reasons",marks:4,topic:"Demand",
  question:"Two reasons demand cakes may increase.",
  steps:["Income rise, substitute price rise, complement fall, advertising, tastes/population."],
  answer:"• **Income rises**, purchasing power increases demand normal good cakes\n• **Price substitute biscuits rises** or advertising/tastes change persuades consumers switch to cakes; population growth also shifts demand right",
  trap:"Own price fall is extension demand, not increase/shift."},
 {q:"4(c)",head:"Taxing private school fees effects",marks:6,topic:"Market failure and government",
  question:"Analyse effects taxing private sector school fees.",
  steps:["Costs/price rise quantity fall, state demand pressure, tax revenue, equity, less spending other, quality/jobs."],
  answer:"Tax raises cost/price private education, quantity demanded falls, some pupils move **state schools** increasing class pressure/government spending. Families staying have less disposable income other goods. Government gains **tax revenue** reduce deficit/fund state education, may improve equity access. Private schools may cut staff/quality or close, unemployment; richer families absorb tax, inequality persists.",
  trap:"Chains stakeholders government/families/schools/state."},
 {q:"4(d)",head:"Encourage clothes firms merge?",marks:8,topic:"Firms",
  question:"Discuss government encourage clothes firms merge.",
  steps:["Economies scale lower costs prices exports jobs survival tax.","Monopoly power prices choice quality diseconomies rationalisation unemployment externalities.","Evaluate competition regulation."],
  answer:"For: merged firm economies scale purchasing/technical/marketing lower average costs, lower prices, compete imports/exports, prevent closures/unemployment, tax revenue. Against: monopoly/oligopoly power raise prices, reduce choice/quality, diseconomies scale management inefficiency, rationalisation duplicate shops/jobs lost, externalities production.\n**Evaluation:** encourage only if efficiencies passed consumers and competition remains; otherwise competition policy block/conditions.",
  trap:"Both consumer and firm effects."},
 {q:"5(a)",head:"Define birth rate",marks:2,topic:"Population",
  question:"Define birth rate.",
  steps:["Live births per 1000 population per year."],
  answer:"Number of **live births per 1,000 population per year**.",
  trap:"Per 1000 and per year both needed."},
 {q:"5(b)",head:"Benefits increase birth rate",marks:4,topic:"Population",
  question:"Two benefits increase birth rate.",
  steps:["Future labour force GDP/tax, child industries demand, optimum population, dependency long term ageing."],
  answer:"• Future **labour force larger**, raising output/GDP and tax revenue, supporting ageing population\n• Demand child-related goods/services creates jobs; may move towards optimum population/productivity",
  trap:"Benefits future, short-term dependency cost opposite."},
 {q:"5(c)",head:"Make demand more price inelastic",marks:6,topic:"Elasticity",
  question:"Analyse firm make demand products more price-inelastic.",
  steps:["Advertising brand loyalty, differentiate quality, eliminate substitutes merge, complements, habit/necessity, limited time."],
  answer:"Advertising/branding creates loyalty/perceived uniqueness, consumers less sensitive price; improve quality/differentiate product fewer close substitutes; merge/acquire competitors eliminate substitutes; make product essential/habit-forming or bundle complement; limited-time offers reduce search alternatives. PED magnitude falls, firm can raise price revenue rises.",
  trap:"Link each to fewer substitutes/loyalty."},
 {q:"5(d)",head:"Prevent workers joining trade unions?",marks:8,topic:"Labour market",
  question:"Discuss governments prevent workers joining trade unions.",
  steps:["Prevent strikes wage cost inflation competitiveness MNC employment.","Workers bargaining wages conditions security communication motivation productivity rights.","Evaluate regulation vs ban."],
  answer:"For prevention: fewer strikes/disruption, lower wage rises/costs/cost-push inflation, competitiveness/current account improve, attract MNCs, employment maintained. Against: workers lose collective bargaining, wages/living standards/conditions/security worsen, exploitation, communication/motivation/productivity fall, inequality, human rights/freedom association.\n**Evaluation:** ban likely harmful long-term; regulate strike ballots/essential services balances stability with worker protection better.",
  trap:"Both economy and worker welfare."}
 ]
};
};

SOLVED_LOADERS["0478"]=function(){
/* Solved data: Computer Science 0478 — own wording, checked vs official mark schemes. */
SOLVED_DATA["0478|2026|May/June|1|2"]={
 duration:"1 hour 45 minutes",totalMarks:75,
 strategy:[
  "75 marks, 1 hour 45 — about 1.4 minutes per mark. Conversions are free marks if you show nibble working.",
  "Hex ↔ binary: one hex digit = 4 bits. Always write leading zeros to full width.",
  "Explain questions: one distinct point per mark, in context of the scenario given.",
  "Precise terms matter: 'electromagnet' not 'magnet', 'directly manipulate hardware' not 'communicate with hardware'."
 ],
 cards:[
 {q:"1(a)",head:"Microphone device type",marks:1,topic:"Hardware",
  question:"Microphone for voice commands: input, output, process or storage?",
  steps:["It captures sound into computer = input."],
  answer:"**A — input**",
  trap:"Tick one box only."},
 {q:"1(b)",head:"Smallest unit of data",marks:1,topic:"Data representation",
  question:"Smallest unit of data stored by smartwatch.",
  steps:["Bit = single 0/1."],
  answer:"**Bit**",
  trap:"Byte is 8 bits — not smallest."},
 {q:"1(c)(i)",head:"Two's complement base",marks:1,topic:"Data representation",
  question:"Two's complement is base 2, 8, 10 or 16?",
  steps:["Binary system."],
  answer:"**A — base 2**",
  trap:"Two's complement is a binary representation for negatives."},
 {q:"1(c)(ii)",head:"32°C in 8-bit two's complement",marks:1,topic:"Data representation",
  question:"8-bit two's complement for 32.",
  steps:["32 = 00100000."],
  answer:"**00100000**",
  trap:"Leading zeros must be present for 8 bits."},
 {q:"1(c)(iii)",head:"−14°C in 8-bit two's complement",marks:1,topic:"Data representation",
  question:"8-bit two's complement for −14.",
  steps:["14=00001110, invert 11110001, add 1 → 11110010."],
  answer:"**11110010**",
  trap:"Invert AND add 1 — sign-magnitude 10001110 is wrong."},
 {q:"1(d)",head:"Smartwatch sensor example",marks:1,topic:"Hardware",
  question:"One sensor built into smartwatch.",
  steps:["Name sensor type, not description."],
  answer:"**Accelerometer** (also light, temperature, proximity, infra-red, pressure, humidity…)",
  trap:"'Heart rate'/'motion'/'touch' too vague — name the sensor."},
 {q:"2(a)",head:"Role of CPU",marks:1,topic:"CPU",
  question:"State role of CPU.",
  steps:["Process/execute instructions, FDE cycle."],
  answer:"To **process/execute instructions** using the fetch–decode–execute cycle.",
  trap:"'Brain of computer' earns nothing."},
 {q:"2(b)",head:"Two other CPU registers",marks:2,topic:"CPU",
  question:"Besides MAR and MDR, give two CPU registers.",
  steps:["PC, CIR, ACC."],
  answer:"• **Program counter (PC)**\n• **Current instruction register (CIR)** (or accumulator ACC)",
  trap:"Repeating MAR/MDR given in question scores zero."},
 {q:"2(c)",head:"MAR and MDR fetching from RAM",marks:3,topic:"CPU",
  question:"Explain how MAR and MDR used when value fetched RAM to CPU.",
  steps:["MAR holds address, MDR holds data fetched."],
  answer:"The **MAR stores the address** in RAM of the value to be fetched. That address is sent to RAM, and the **value/data copied back is stored in the MDR**.",
  trap:"Swap MAR/MDR roles and lose marks — MAR=address, MDR=data."},
 {q:"2(d)",head:"3 GHz clock speed meaning",marks:2,topic:"CPU",
  question:"Describe 3 GHz clock speed.",
  steps:["3 billion cycles per second."],
  answer:"**3 billion** clock cycles / FDE cycles are processed **per second**.",
  trap:"Say billion, not million; per second essential."},
 {q:"3(a)",head:"Incorrect hex statement",marks:1,topic:"Data representation",
  question:"Which is incorrect about hex for error codes? A easier debug B easier read C less screen space D less storage space.",
  steps:["Hex display doesn't change storage."],
  answer:"**D — hexadecimal uses less storage space** (incorrect; storage is still binary)",
  trap:"Hex is human-friendly display only."},
 {q:"3(b)",head:"Hex to binary: 152 and 30F",marks:2,topic:"Data representation",
  question:"Convert hex 152 and 30F to binary.",
  steps:["Each digit 4 bits: 1=0001,5=0101,2=0010; 3=0011,0=0000,F=1111."],
  answer:"152 = **0001 0101 0010**\n30F = **0011 0000 1111**",
  trap:"Keep leading zeros in each nibble."},
 {q:"3(c)",head:"Binary to hex",marks:2,topic:"Data representation",
  question:"Convert 010001110101 and 101011101000 to hex.",
  steps:["Group in 4s from right: 0100 0111 0101=475; 1010 1110 1000=AE8."],
  answer:"010001110101 = **475**\n101011101000 = **AE8**",
  trap:"Group from right, A=10, E=14."},
 {q:"3(d)",head:"Hex to denary: 0A2 and 104",marks:2,topic:"Data representation",
  question:"Convert hex 0A2 and 104 to denary.",
  steps:["0A2=0×256+10×16+2=162; 104=256+0+4=260."],
  answer:"0A2 = **162**\n104 = **260**",
  trap:"A=10, place values 256,16,1."},
 {q:"3(e)(i)",head:"Packet parts besides payload",marks:2,topic:"Networks",
  question:"Packet divided into three parts, one payload. Name other two.",
  steps:["Header and trailer."],
  answer:"• **Header**\n• **Trailer**",
  trap:"Payload is data; header has addresses, trailer error check."},
 {q:"3(e)(ii)",head:"Router role in packet switching",marks:3,topic:"Networks",
  question:"Explain role of router in packet switching.",
  steps:["Read destination IP, forward packet, choose fastest route via routing table."],
  answer:"Router **examines packet to find destination IP address**, **forwards packet towards destination**, and **determines route each packet takes** — the fastest/most efficient path, using/updating a routing table.",
  trap:"'Packets take different paths' without router deciding earns nothing."},
 {q:"3(f)(i)",head:"Magnetic storage features",marks:2,topic:"Storage",
  question:"Two features of magnetic storage besides moving parts.",
  steps:["Electromagnets, platters tracks/sectors, read/write head."],
  answer:"• Uses **electromagnets** to read/write data on **platters** divided into tracks and sectors\n• Has a **read/write head/arm**",
  trap:"'Uses magnets' too vague — electromagnet required."},
 {q:"3(f)(ii)",head:"Faster storage than magnetic",marks:1,topic:"Storage",
  question:"Storage type for faster read/write than magnetic.",
  steps:["Solid-state."],
  answer:"**Solid-state drive (SSD)**",
  trap:"Optical is slower, not faster."},
 {q:"3(g)(i)",head:"Why lossless for videos",marks:2,topic:"Compression",
  question:"Two reasons choose lossless over lossy.",
  steps:["Original recoverable, quality retained."],
  answer:"• **Original video can be recovered exactly** when decompressed\n• **Quality retained** — no reduction/artefacting",
  trap:"'No data removed' alone just defines lossless; link to quality/original."},
 {q:"3(g)(ii)",head:"Advantage of lossy instead",marks:1,topic:"Compression",
  question:"One advantage of lossy compression.",
  steps:["Smaller file, faster transmission, less bandwidth/buffering."],
  answer:"**Smaller file size**, so faster transmission and less bandwidth/buffering when streaming.",
  trap:"Quality is worse with lossy — advantage is size/speed."},
 {q:"3(g)(iii)",head:"How lossless compression works",marks:4,topic:"Compression",
  question:"Explain how videos compressed using lossless compression.",
  steps:["Algorithm e.g. RLE, repeating frames/pixels identified and indexed, redundancy eliminated, differences recorded."],
  answer:"A **compression algorithm** such as run-length encoding (RLE) is used. **Repeating frames/pixels** (and sound samples) are identified and **indexed** instead of stored repeatedly, eliminating redundancy. Differences between frames are recorded, so original can be reconstructed exactly.",
  trap:"'Repeating patterns' too vague — say frames/pixels/samples indexed."},
 {q:"4(a)",head:"Odd parity bits",marks:3,topic:"Error detection",
  question:"Odd parity bit for bytes: 0101110, 1110111, 1000100 (parity bit added).",
  steps:["Count 1s: 4 even→parity1; 6 even→1; 2 even→1. Total must be odd."],
  answer:"• 0101110 → parity bit **1**\n• 1110111 → parity bit **1**\n• 1000100 → parity bit **1**",
  trap:"Odd parity: total number of 1s including parity must be odd."},
 {q:"4(b)(i)",head:"Why parity may miss error",marks:2,topic:"Error detection",
  question:"Explain why error may not be detected by parity byte check.",
  steps:["Even number bits flipped/transposition keeps count odd."],
  answer:"If **even number of bits flip** or bits are transposed, **count of 1s remains odd**, so byte still meets parity and error passes undetected.",
  trap:"'Even errors' vague — say even number of bits flipped."},
 {q:"4(b)(ii)",head:"Other error detection methods",marks:2,topic:"Error detection",
  question:"Two other error detection methods.",
  steps:["Checksum, parity block, echo check, ARQ."],
  answer:"• **Checksum**\n• **Parity block check** (or echo check / ARQ)",
  trap:"Check digit is data entry, not transmission — not accepted."},
 {q:"4(c)(i)",head:"Encryption method",marks:1,topic:"Cyber security",
  question:"One method of encryption.",
  steps:["Symmetric or asymmetric."],
  answer:"**Asymmetric encryption** (public/private key) or symmetric.",
  trap:"SSL is protocol using encryption, not method itself."},
 {q:"4(c)(ii)",head:"Encryption key meaning",marks:1,topic:"Cyber security",
  question:"What is encryption key?",
  steps:["String used by algorithm to encrypt/decrypt."],
  answer:"A **string of characters/numbers used by encryption algorithm** to encrypt/decrypt data.",
  trap:"Key is data fed to algorithm, not algorithm itself alone."},
 {q:"4(c)(iii)",head:"Name for encrypted data",marks:1,topic:"Cyber security",
  question:"Name given to encrypted data.",
  steps:["Cipher text."],
  answer:"**Cipher text**",
  trap:"Plain text is original unencrypted data."},
 {q:"5(a)",head:"Cyber security threats table",marks:5,topic:"Cyber security",
  question:"Complete table: password combinations attack; hacking; many requests crash server; spyware; packet analysis threat.",
  steps:["Brute-force, hacking definition, DDoS, spyware definition, data interception."],
  answer:"• Repeated password combinations = **brute-force attack**\n• Hacking = **gaining unauthorised access to device/account/system**\n• Many computers flooding server = **distributed denial of service (DDoS)**\n• Spyware = malware that **records/tracks keypresses** from user's device\n• Analysing packets in transmission, useful packets to attacker = **data interception / packet sniffing**",
  trap:"Hacking must mention unauthorised access; spyware must mention recording keypresses/activity specifically."},
 {q:"5(b)",head:"Access levels preventing attacks",marks:5,topic:"Cyber security",
  question:"Explain how access levels help prevent cyber attack succeeding.",
  steps:["Limit access, different permissions, attacker limited to user rights, can't delete/install malware/view confidential."],
  answer:"Access levels **limit user's access to data** by giving **different permissions** (read-only, read-write, execute, administrator). Attacker compromising account only gets **data that user can access**, so cannot **delete/edit/corrupt** protected data, **install malware** without administrator rights, or **view confidential data** such as financial accounts.",
  trap:"'Different access levels' vague — name permissions like read-only/administrator."},
 {q:"6(a)",head:"Image converted to binary",marks:3,topic:"Data representation",
  question:"Explain how photograph image converted to binary.",
  steps:["Broken into pixels, each single colour, each colour binary value."],
  answer:"Image is **broken down into pixels**. Each pixel is **single colour**, and each colour/pixel is given a **binary value** stored by phone.",
  trap:"Resolution/colour depth not credited here — pixels + binary value is core."},
 {q:"6(b)",head:"AI improving flower identification",marks:4,topic:"Artificial intelligence",
  question:"Explain how app can use AI to improve identifying flower.",
  steps:["Machine learning adapts rules, image recognition patterns, feedback, training images."],
  answer:"App uses **machine learning**, adapting its own data/rules/processes over time. **Image recognition** analyses patterns in flowers, **user feedback** identifies successful/unsuccessful identifications, and training with more flower pictures teaches new characteristics, improving accuracy.",
  trap:"'Learns and adapts' alone too vague — say adapts rules/data, feedback, training."},
 {q:"6(c)(i)",head:"Cloud storage advantage",marks:1,topic:"Cloud storage",
  question:"One advantage cloud vs local on smartphone for app user.",
  steps:["Saves device storage, access any device, survives loss."],
  answer:"Data **does not take storage space on phone**, leaving more room for other files (and accessible from any device / if phone lost).",
  trap:"'Access anywhere' vague — phone already anywhere; say any device."},
 {q:"6(c)(ii)",head:"Cloud storage disadvantages",marks:2,topic:"Cloud storage",
  question:"Two disadvantages cloud vs local.",
  steps:["Needs internet, downtime, third-party security, slower access."],
  answer:"• **Needs internet connection** — slow/unstable connection makes app difficult to use\n• If **cloud service fails/down**, access to data lost; also relies on third party to keep data secure",
  trap:"Cost not relevant in scenario — focus access/security."},
 {q:"7(a)",head:"Low-level language meaning",marks:1,topic:"Programming languages",
  question:"What is low-level language?",
  steps:["Close to machine code/binary, little abstraction."],
  answer:"Language **close to binary/machine code processed by computer**, with little abstraction.",
  trap:"'Uses mnemonics' only assembly; 'understood by computer' not accepted wording."},
 {q:"7(b)",head:"Low-level language examples",marks:2,topic:"Programming languages",
  question:"Two examples low-level language.",
  steps:["Assembly, machine code."],
  answer:"• **Assembly language**\n• **Machine code / binary**",
  trap:"Python/Java are high-level."},
 {q:"7(c)",head:"Translator for low-level language",marks:1,topic:"Programming languages",
  question:"Translator for low-level (assembly) language.",
  steps:["Assembler."],
  answer:"**Assembler**",
  trap:"Compiler/interpreter are for high-level languages."},
 {q:"7(d)",head:"Why low-level for vending machine",marks:2,topic:"Programming languages",
  question:"Two reasons choose low-level over high-level.",
  steps:["Direct hardware control, faster, specific hardware, memory efficient, smaller file, portability not needed."],
  answer:"• Can **directly manipulate/access hardware** with low-level control of specific device\n• Program **faster to execute** and uses memory/storage more efficiently",
  trap:"'Communicate with hardware' vague — must say directly manipulate."},
 {q:"7(e)",head:"IDE functions from list",marks:3,topic:"Programming languages",
  question:"Pick three IDE functions: auto-correction, binary converter, IP, MAC, machine independence, prettyprint, protocol identifier, run-time environment.",
  steps:["Auto-correction, prettyprint, run-time environment."],
  answer:"• **Auto-correction**\n• **Prettyprint**\n• **Run-time environment**",
  trap:"IP/MAC addresses are networking, not IDE."}
 ]
};
SOLVED_DATA["0478|2026|May/June|2|2"]={
 duration:"1 hour 45 minutes",totalMarks:75,
 strategy:[
  "75 marks. Pseudocode syntax: ← assignment, IF…THEN…ENDIF, FOR…NEXT, REPEAT…UNTIL, WHILE…ENDWHILE.",
  "Trace tables: update one variable at a time, exactly as flowchart order dictates.",
  "15-mark program: declarations, comments, meaningful names, all requirements — checklist them off.",
  "Logic: build gates inside-out, max two inputs per gate, do not simplify."
 ],
 cards:[
 {q:"1",head:"Iteration statements",marks:1,topic:"Programming",
  question:"Two pseudocode iteration statements: A CASE/IF B FOR/IF C FOR/WHILE D REPEAT/CASE.",
  steps:["Iteration = loops."],
  answer:"**C — FOR…NEXT and WHILE…DO…ENDWHILE**",
  trap:"IF and CASE are selection, not iteration."},
 {q:"2",head:"Single character data type",marks:1,topic:"Programming",
  question:"Data type for single letter/symbol/number from keyboard.",
  steps:["Char."],
  answer:"**B — char**",
  trap:"String is multiple characters; integer numeric only."},
 {q:"3(a)(i)",head:"Validation: not blank",marks:1,topic:"Validation",
  question:"Check data input not left blank.",
  steps:["Presence check."],
  answer:"**Presence check**",
  trap:"Length check is size, presence is existence."},
 {q:"3(a)(ii)",head:"Validation: calculated final value",marks:1,topic:"Validation",
  question:"Value at end calculated from previous values.",
  steps:["Check digit."],
  answer:"**Check digit**",
  trap:"Checksum is transmission; check digit here."},
 {q:"3(b)",head:"Format check purpose + example",marks:3,topic:"Validation",
  question:"Explain purpose format check and example use.",
  steps:["Matches pattern/structure, set letters/numbers/characters, example date/email."],
  answer:"Format check ensures input **matches required pattern/structure**, e.g. containing set numbers of letters/digits or specific characters. Example: date must follow **dd/mm/yyyy**, or email must contain @.",
  trap:"Example must show format pattern, not just 'date'."},
 {q:"3(c)",head:"Pseudocode validation 15 whole numbers",marks:6,topic:"Programming",
  question:"Input numbers one at time; whole store in Accepted[]; not whole re-input until whole; after 15 output completed. Prompts/messages.",
  steps:["FOR 1 TO 15, REPEAT input, test MOD(Value,1)=0, store, UNTIL whole, completion output."],
  answer:"FOR Counter ← 1 TO 15\n  REPEAT\n    OUTPUT \"Input a whole number\"\n    INPUT Value\n    IF MOD(Value,1) <> 0 THEN\n      OUTPUT \"Not a whole number, please re-input\"\n    ELSE\n      Accepted[Counter] ← Value\n    ENDIF\n  UNTIL MOD(Value,1) = 0\nNEXT Counter\nOUTPUT \"The check has been completed\"",
  trap:"Store only when whole; loop exactly 15 accepted values."},
 {q:"4",head:"Coding and testing stages",marks:6,topic:"Program development",
  question:"Outline coding stage and testing stage (3 marks each).",
  steps:["Coding: write code from design, comments/maintainable, procedures/libraries, IDE/compiler, iterative small tests.","Testing: test data known outcomes, valid/invalid, debug, types normal/abnormal/boundary."],
  answer:"**Coding:** writing program code in programming language using design pseudocode/flowcharts; documenting with comments for maintainability; writing procedures/functions and using library routines; using IDE/compiler/interpreter; testing small parts as written to refine code.\n**Testing:** final testing whole program using test data with known outcomes to check expected results, valid accepted/invalid rejected; correcting errors/debugging; using normal, abnormal, boundary/extreme test data.",
  trap:"Max 3 per stage — balance points, don't write six on coding only."},
 {q:"5(a)",head:"Find four pseudocode errors",marks:4,topic:"Programming",
  question:"Accounts search pseudocode errors lines 03,05,07,09.",
  steps:["AccountID string not integer; INPUT not OUTPUT; IF not CASE; Accounts[Row,2] not [1,2]."],
  answer:"• Line 03: DECLARE AccountID : **STRING** (contains letters+numbers)\n• Line 05: **INPUT** AccountID\n• Line 07: **IF** AccountID = Accounts[Row,1] THEN\n• Line 09: OUTPUT name **Accounts[Row,2]**",
  trap:"Give line number + correction for each."},
 {q:"5(b)",head:"Search algorithm name",marks:1,topic:"Algorithms",
  question:"Name algorithm checking each row sequentially.",
  steps:["Linear search."],
  answer:"**Linear search** (sequential search)",
  trap:"Binary search needs sorted data and halving."},
 {q:"5(c)",head:"Add not-found message",marks:5,topic:"Programming",
  question:"Modify algorithm inform user account not found. State placement, don't rewrite whole.",
  steps:["Flag FALSE before loop, TRUE when found, after loop IF FALSE output."],
  answer:"Before loop (before line 06): DECLARE Flag : BOOLEAN / Flag ← FALSE\nInside found branch (lines 08–10): Flag ← TRUE\nAfter loop (after line 11):\nIF Flag = FALSE THEN\n  OUTPUT \"Account number not found in the array\"\nENDIF",
  trap:"State placement — no location caps marks."},
 {q:"6(a)",head:"Trace table double letters",marks:6,topic:"Algorithms",
  question:"Trace flowchart inputs post,Y,committee,N. (bookkeeper not reached as N stops).",
  steps:["post: length4, adjacent equal? p-o,o-s,s-t none Count0 output0, Choice Y repeat.","committee: mm,tt,ee =3 doubles output3, Choice N stop."],
  answer:"Word=post, WordLength=4, Count stays **0** (NumLetter 1→2→3→4), OUTPUT **0**, Choice=Y\nWord=committee, WordLength=9, Count rises at mm (1), tt (2), ee (**3**), NumLetter 1→9, OUTPUT **3**, Choice=N, STOP",
  trap:"bookkeeper never processed because Choice N stops algorithm."},
 {q:"6(b)",head:"Flowchart purpose",marks:1,topic:"Algorithms",
  question:"Purpose of flowchart algorithm.",
  steps:["Counts adjacent repeated letters."],
  answer:"**Count/output number of double/repeated letter pairs in a word.**",
  trap:"Not counting all repeated letters anywhere — adjacent pairs."},
 {q:"7(a)",head:"Reason store data in file",marks:1,topic:"File handling",
  question:"One reason store data in file.",
  steps:["Permanent/non-volatile, reuse, backup/share."],
  answer:"So data is **stored permanently** and not lost when program/machine switched off, can be used again later.",
  trap:"RAM is volatile — file is permanent."},
 {q:"7(b)",head:"Load line from Names.txt",marks:4,topic:"File handling",
  question:"Pseudocode load line from Names.txt assign to variable.",
  steps:["Declare, open read, readfile, closefile."],
  answer:"DECLARE Name : STRING\nOPENFILE \"Names.txt\" FOR READ\nREADFILE \"Names.txt\", Name\nCLOSEFILE \"Names.txt\"",
  trap:"Filename in quotes and consistent; close file."},
 {q:"8(a)",head:"Logic circuit Z=NOT(B OR NOT C) XOR (A NAND C)",marks:5,topic:"Logic gates",
  question:"Draw circuit, max two inputs/gate, don't simplify. Describe gates/connections.",
  steps:["NOT C; B OR (NOT C); NOT that; A NAND C; XOR two results."],
  answer:"Gate 1: **NOT** gate input C → NOT C\nGate 2: **OR** gate inputs B and NOT C → B OR NOT C\nGate 3: **NOT** gate input Gate2 → NOT(B OR NOT C)\nGate 4: **NAND** gate inputs A and C → A NAND C\nGate 5: **XOR** gate inputs Gate3 and Gate4 → **Z**",
  trap:"Five gates exactly; NAND is AND+NOT combined gate."},
 {q:"8(b)",head:"Truth table",marks:4,topic:"Logic gates",
  question:"Complete Z for ABC 000 to 111.",
  steps:["Compute NOT(B OR NOT C) and A NAND C then XOR each row."],
  answer:"000→**1**  001→**0**  010→**1**  011→**1**\n100→**1**  101→**1**  110→**1**  111→**0**",
  trap:"XOR outputs 1 only when inputs differ."},
 {q:"9(a)",head:"Database field data types",marks:4,topic:"Databases",
  question:"CAR_PARTS types: PartID letters+numbers, PartName, CarType 4-digit code, Price 2dp, Size/one size, Colour single letter, NumberInStock, InStock yes/no.",
  steps:["Text,text,integer/text,real,text,character,integer,Boolean."],
  answer:"PartID **text**, PartName **text**, CarType **integer** (or text), Price **real**, Size **text**, Colour **character**, NumberInStock **integer**, InStock **Boolean**",
  trap:"Price real not integer (decimals); Colour character single letter."},
 {q:"9(b)",head:"SQL brake pads query",marks:4,topic:"Databases",
  question:"List PartID, CarType, NumberInStock for brake pads.",
  steps:["SELECT fields FROM table WHERE PartName='brake pads'."],
  answer:"SELECT PartID, CarType, NumberInStock\nFROM CAR_PARTS\nWHERE PartName = \"brake pads\";",
  trap:"Field spelling exact; quotes around text value; semicolon."},
 {q:"9(c)",head:"Why InStock field unnecessary",marks:2,topic:"Databases",
  question:"Reason InStock not needed.",
  steps:["NumberInStock 0 = out, positive = in."],
  answer:"**NumberInStock already shows it**: value **0 means out of stock**, positive value means in stock, so InStock duplicates information.",
  trap:"Redundant derived data risks inconsistency."},
 {q:"10",head:"15-mark program: yearly rainfall",marks:15,topic:"Programming project",
  question:"Declare/init Rainfall[365]=0, input daily mm, total cm 2dp, mean mm 4dp, days no rain, longest consecutive dry, outputs, drought if ≥15. Comments, declarations, messages.",
  steps:["Declarations, init loop, input loop, total/mean/rounding, count zeros, consecutive dry tracking max, outputs, drought selection."],
  answer:"// declarations\nDECLARE Rainfall : ARRAY[1:365] OF REAL\nDECLARE Index, NoRain, DryDays, MaxDryDays : INTEGER\nDECLARE TotalRain, AverageRain : REAL\n// initialise array to zero\nFOR Index ← 1 TO 365\n  Rainfall[Index] ← 0\nNEXT Index\n// input daily rainfall\nFOR Index ← 1 TO 365\n  OUTPUT \"Input rainfall in mm for day \", Index\n  INPUT Rainfall[Index]\nNEXT Index\n// total and mean\nTotalRain ← 0\nFOR Index ← 1 TO 365\n  TotalRain ← TotalRain + Rainfall[Index]\nNEXT Index\nAverageRain ← ROUND(TotalRain/365, 4)\nTotalRain ← ROUND(TotalRain/10, 2) // mm to cm\n// count dry days and longest dry run\nNoRain ← 0\nDryDays ← 0\nMaxDryDays ← 0\nFOR Index ← 1 TO 365\n  IF Rainfall[Index] = 0 THEN\n    NoRain ← NoRain + 1\n    DryDays ← DryDays + 1\n    IF DryDays > MaxDryDays THEN MaxDryDays ← DryDays ENDIF\n  ELSE\n    DryDays ← 0\n  ENDIF\nNEXT Index\n// output statistics\nOUTPUT \"Total rainfall: \", TotalRain, \" cm\"\nOUTPUT \"Mean daily rainfall: \", AverageRain, \" mm\"\nOUTPUT \"Days with no rainfall: \", NoRain\nOUTPUT \"Longest consecutive dry days: \", MaxDryDays\nIF MaxDryDays >= 15 THEN\n  OUTPUT \"There was a drought this year\"\nENDIF",
  trap:"Mean uses mm total before converting to cm; reset DryDays on rainy day; rounding 2dp cm / 4dp mean."}
 ]
};
};

SOLVED_LOADERS["0500"]=function(){
/* Solved data: English Language 0500 — own model answers from the official mark schemes' indicative content. */
SOLVED_DATA["0500|2026|May/June|1|2"]={
 duration:"2 hours",totalMarks:80,
 strategy:[
  "Two hours, 80 marks. Short comprehension first (fast marks), then summary, language analysis, and the directed writing — budget roughly 25 / 25 / 30 / 40 minutes.",
  "Own words means own words: for 2-mark phrases, explain both strands of meaning with synonyms, never copy the phrase back.",
  "Summary: hunt the points first (about ten), then write continuous prose under the word limit. Notes and copying lose writing marks.",
  "Language analysis: quote short, then explain effect — what it suggests, what feeling it creates, why the writer chose it. Naming devices without effect earns little.",
  "Directed writing: cover every bullet, adopt the voice/role, and develop points with detail from the text in your own words."
 ],
 cards:[
 {q:"1(a)",head:"Critically endangered rhino species",marks:1,topic:"Comprehension",
  question:"How many species of rhinoceros are critically endangered?",
  steps:["Locate the fact in Text A and lift the number only."],
  answer:"**Three**",
  trap:"Adding explanation wastes time on a 1-mark retrieval question."},
 {q:"1(b)(i)",head:"Own words: 'terrific fuss'",marks:2,topic:"Vocabulary in context",
  question:"Using your own words, explain 'terrific fuss' (line 4).",
  steps:["Two strands: terrific = scale/intensity; fuss = commotion/protest. Replace both."],
  answer:"An **enormous uproar** — a huge amount of protest and commotion.",
  trap:"Explaining only 'fuss' or only 'terrific' caps at 1 mark."},
 {q:"1(b)(ii)",head:"Own words: 'draw tourists'",marks:2,topic:"Vocabulary in context",
  question:"Using your own words, explain 'draw tourists' (line 5).",
  steps:["Draw = attract/entice; tourists = visitors/travellers. Replace both."],
  answer:"**Attract visitors** — pull in travellers who want to come and see them.",
  trap:"Keeping the word 'tourists' loses the second strand."},
 {q:"1(c)",head:"Losing a keystone species",marks:2,topic:"Comprehension",
  question:"Give two potential effects on an ecosystem of losing a keystone species.",
  steps:["One mark per distinct effect from paragraph 3."],
  answer:"• The ecosystem may suffer **irreparable damage** and be unable to adapt to environmental change\n• **Invasive species may take over**, shifting the ecosystem in a new direction",
  trap:"Two versions of 'damage' count once — give two different effects."},
 {q:"1(d)(i)",head:"Why rhinos were overlooked",marks:2,topic:"Comprehension",
  question:"Two reasons researchers had not previously looked closely at rhinos' ecosystem role.",
  steps:["Find both reasons in paragraphs 4–5."],
  answer:"• Other species were **more obvious eco-engineers**, so attention went to them\n• Previous studies focused on **the rhino species itself**, not its effect on the landscape",
  trap:"Inventing reasons (funding, danger) not in the text earns nothing."},
 {q:"1(d)(ii)",head:"How scientists identified rhino impact",marks:3,topic:"Comprehension",
  question:"Explain what scientists did to identify the impact of rhinos on the landscape.",
  steps:["Method chain: aerial surveys → distribution change → plant data."],
  answer:"Scientists used **aerial survey records** to track how **rhino distribution had increased** and pinpoint where rhinos now lived. They then **recorded and analysed the plant species** in those areas to see how vegetation had changed as rhinos returned.",
  trap:"Vague 'they studied rhinos' — name the aerial surveys and plant recording."},
 {q:"1(e)",head:"Doubts about 'keystone' label",marks:3,topic:"Inference",
  question:"Own words: why might some people not be convinced rhinos are a keystone species?",
  steps:["Three doubts: short time, one place, term itself disputed."],
  answer:"Rhinos have only **recently repopulated the park**, so their role is **not yet confirmed** and needs longer study. Evidence comes from **only one location**, so other places must be checked. Some also **dispute the term itself**, arguing no single animal is truly a keystone species or that the label is too simple.",
  trap:"Copying text phrases — this question requires predominantly own words."},
 {q:"1(f)",head:"Summary: winning baby rhino name",marks:15,topic:"Summary writing",
  question:"According to Text B, what will judges look for in the winning name? Continuous writing, own words, max 120 words. 10 content + 5 writing.",
  steps:["Hunt ~10 points: represents rhino, imposing+endearing, suits adult, conservation message, timeless not celebrity, original, not silly/funny, dignity/calmness, nature connection, easy to pronounce.","Write as flowing prose, link points, stay under 120 words."],
  answer:"The judges want a name that truly represents this rhino rather than merely labelling him: **imposing yet endearing**, capturing both his strength and his appeal, and one he can **grow into** so it still suits a fully grown adult. It should **raise awareness of conservation**, reminding people rhinos need protection, and reflect the **dignity and calmness** of the species and their place in the landscape. It must be **original and inventive**, but **not silly, sweet or trying to be funny**, and not a fashionable celebrity name that will date. Finally, it should be **simple to say** and stand the test of time. (108 words)",
  trap:"Note form, copying phrases, or exceeding 120 words all cost marks. Every sentence should carry a content point."},
 {q:"2(a)(i)",head:"Find the phrase: critical to wellbeing",marks:1,topic:"Vocabulary",
  question:"Word/phrase suggesting creatures are critical to the wellbeing of the Earth.",
  steps:["Scan opening lines for synonym of critical/wellbeing."],
  answer:"**'vital to our planet's health'**",
  trap:"Quote exactly — paraphrasing loses the mark here."},
 {q:"2(a)(ii)",head:"Find the word: disappearing",marks:1,topic:"Vocabulary",
  question:"Word suggesting rhinos as a species were disappearing.",
  steps:["Look for vanishing/dying out synonym."],
  answer:"**'vanishing'**",
  trap:"One word is enough; do not add explanation."},
 {q:"2(a)(iii)",head:"Find the word: basic accommodation",marks:1,topic:"Vocabulary",
  question:"Word suggesting volunteer accommodation was basic.",
  steps:["Synonym for basic/primitive."],
  answer:"**'rudimentary'**",
  trap:"Quote the text word, not your synonym."},
 {q:"2(a)(iv)",head:"Find the phrase: only just sufficient money",marks:1,topic:"Vocabulary",
  question:"Phrase suggesting only just sufficient money for drugs.",
  steps:["Look for barely enough funds."],
  answer:"**'barely enough funds'**",
  trap:"Include 'barely' — that carries 'only just'."},
 {q:"2(b)(i)",head:"Own words: cooperating",marks:1,topic:"Vocabulary in context",
  question:"Explain 'cooperating' in 'rhinos aren't exactly cooperating'.",
  steps:["Context: rhinos not doing what people want."],
  answer:"**Behaving helpfully / doing what is expected of them** — which the rhinos are not.",
  trap:"Dictionary definition without context may miss the irony."},
 {q:"2(b)(ii)",head:"Own words: mission",marks:1,topic:"Vocabulary in context",
  question:"Explain 'mission' in 'The mission? To move this crash of rhinos…'.",
  steps:["Mission = task/objective to achieve."],
  answer:"The **particular task or goal** they wanted to achieve.",
  trap:"Not a military/religious mission here."},
 {q:"2(b)(iii)",head:"Own words: annual",marks:1,topic:"Vocabulary in context",
  question:"Explain 'annual' in 'annual vet check'.",
  steps:["Annual = yearly."],
  answer:"**Once every year**.",
  trap:"Simple synonym is enough for 1 mark."},
 {q:"2(c)",head:"Writer's attitude to the director",marks:3,topic:"Inference",
  question:"Use one example to explain the writer's attitude to the director's behaviour. Own words.",
  steps:["Pick one vivid example, explain what it reveals: pompous imitation, hurt pride, irresponsible risk to cameraman.","Attitude: mocking, critical, sees him as arrogant and cowardly."],
  answer:"The writer is **scornful of the director**. When he copies Izelle, 'strutting forwards' calling 'Come!', the verb suggests **pompous, false confidence** — he pretends to authority he does not have and endangers the rhinos by interfering. Told off, he 'recoils, shocked' because he is used to being in control, and then, pride wounded, he pushes his camera operator 'perilously close' to the rhinos. The writer presents him as **arrogant yet cowardly**: happy to risk someone else's safety to save face, unlike Izelle who genuinely knows how to handle the animals.",
  trap:"Retelling events without naming the attitude (critical/mocking) caps marks."},
 {q:"2(d)",head:"Language analysis: paragraphs 8–9",marks:15,topic:"Language analysis",
  question:"Explain how writer uses language for meaning/effect in paragraphs 8 (Mina and adult rhino) and 9 (first day volunteering). Three examples each, including imagery. 200–300 words.",
  steps:["Para 8: sculpture/landscape imagery, 'my little Tank', sweet scent, dusty memories — tenderness, awe, nostalgia.","Para 9: t-shirt 'screamed', precious elixir, dented bottles, oversized pebble, crumpling bottle — urgency, scarcity, vulnerability.","Quote short, analyse connotations and effect, link to Mina's feelings."],
  answer:"In paragraph 8, language conveys Mina's tender awe at the adult Tank. Running her hands over the **'broad sculpture of his forehead'** presents the rhino as a work of art, suggesting reverence and disbelief at his size and beauty. **'Exploring the landscape of this massive entity'** extends the imagery: Tank is terrain to be travelled, emphasising the contrast between small human and huge animal, and how unfamiliar the grown rhino feels. Calling him **'my little Tank'** is affectionately ironic — he is no longer little — revealing parental love and pride that the traumatised baby has become a **'big, beautiful full-grown rhino'**. Sensory detail, **'breathing in his sweet scent'** and mud that **'crumbles to dusty memories'**, links present touch and smell to the past, creating nostalgia: the adult before her dissolves into memory of their first meeting.\n\nParagraph 9 contrasts this calm with the urgency and scarcity of Mina's first day. Izelle's t-shirt **'screamed'** its slogan, a violent verb suggesting desperation to be heard: action matters, not opinion. The milk is a **'precious elixir'**, imagery elevating cheap formula into life-giving magic, while it is **'dribbled into dented, plastic bottles'** — the worn containers imply limited funds and make-do care. Tank as **'an over-sized pebble of dark, grey stone'** captures his vulnerability: solid like rock yet small and helpless. When he finally feeds, **'crumpling the bottle flat in greedy relief'** shows desperate hunger and the volunteers' relief. Together, imagery moves from fragility and scarcity to strength and security, mirroring Mina's journey. (about 270 words)",
  trap:"Listing devices ('metaphor, simile') without explaining effect stays in low bands. Always: quote → meaning → effect/feeling."},
 {q:"3",head:"Directed writing: Izelle interview",marks:25,topic:"Directed writing",
  question:"You are Izelle, interviewed about Saving Baby Rhinos. Answer three questions: why sanctuary matters/work involved; what Saving Baby Rhinos is/how success; how sanctuary changed. 250–350 words, own words.",
  steps:["Cover all three bullets in order, interview format with questions.","Develop: rescue/medical/training work; adoption project, Mina, website, social media viral, Rhino Cam, education; vehicle, pastures, security drones/guards, accommodation, funds.","Voice: passionate, practical, first person."],
  answer:"**Interviewer:** Why is the rhino sanctuary so important to you, and what does your work there involve?\n\n**Izelle:** Because these animals will vanish without action, not opinions. Rhinos are family to me, and every orphan we rescue is a life pulled back from extinction. My work is practical and constant: rescuing injured calves, moving adults safely for their yearly vet checks, giving medical treatment, and training international volunteers to mix milk precisely and bottle-feed babies whose survival depends on getting it right. I also have to manage film crews, who mean well but do not always understand that rhinos need firm, experienced handling.\n\n**Interviewer:** What is Saving Baby Rhinos, and how did it become such a success?\n\n**Izelle:** It began as Mina's idea — an adoption project where supporters become 'rhino parents' through regular donations. I was sceptical at first, but Mina, who helped every summer holiday, drove it with real determination. A volunteer built our website, then a social-media post about Tank went viral because people fell for that tiny, vulnerable calf. Rhino parents receive updates and access to Rhino Cam, so they watch their rhino grow and stay committed. Documentaries and virtual school visits spread the message to communities and younger audiences.\n\n**Interviewer:** How has the sanctuary changed thanks to Saving Baby Rhinos?\n\n**Izelle:** Enormously. Donations bought a new support vehicle, so moving rhinos is safer, and more pasture, so adults can roam and we can care for larger numbers. We now pay trained guards and camera drones to prevent poaching. Volunteer accommodation has improved from rudimentary cabins, bringing more helpers, and instead of barely affording medicines, we can fund regular vet checks and employ more staff. The rhinos are protected, and so is their future. (about 300 words)",
  trap:"Missing a bullet, writing as Mina, or copying text phrases loses content marks. Interview format and Izelle's voice earn writing marks."}
 ]
};
SOLVED_DATA["0500|2026|May/June|2|2"]={
 duration:"2 hours",totalMarks:80,
 strategy:[
  "Section A directed writing (40) + one composition (40). Split time evenly: about 55 minutes each plus planning.",
  "Directed writing: use BOTH texts, own words, cover both bullets, match form (speech = address audience, rhetorical devices, clear stance).",
  "Evaluate, don't list: weigh benefits against harms and reach a judgement — top content bands require evaluation.",
  "Composition: plan structure before writing. Descriptive = sensory detail and atmosphere, no plot needed. Narrative = conflict, turning point, resolution.",
  "Writing marks reward varied sentences, precise vocabulary and accuracy. Short punchy sentences for effect; complex sentences for argument."
 ],
 cards:[
 {q:"1",head:"Speech: remove technology from classrooms?",marks:40,topic:"Directed writing",
  question:"Speech to parents, teachers and community on proposal to remove technology from all classrooms. Evaluate effect on students/learning; views on impact on teachers/wider community. Use both texts, own words, 250–350 words. 15 content + 25 writing.",
  steps:["Stance: against blanket removal, for controlled use — allows evaluation of both sides.","Students: screen addiction/shallow reading vs engaging lessons, access anywhere, independence, misinformation skills, help for poor/disabled.","Teachers/community: cost/reliability/safety vs workload, relationships, future workforce skills.","Speech form: direct address, rhetorical questions, rule of three, strong close."],
  answer:"Good evening, parents, teachers and neighbours. The proposal before us is simple: remove technology from every classroom. I understand its appeal — but I urge you to reject a blanket ban.\n\nLet us be honest about the harms. Some children arrive at school already hooked on screens, reluctant to tackle difficult processes, skimming texts shallowly rather than reading deeply. Young pupils in particular may lack the self-discipline to use devices sensibly, and the internet, unsupervised, is unsafe. Technology can also erode resilience: when answers are instant, perseverance — essential in learning and in life — withers.\n\nYet removing it entirely would harm the very students we want to protect. Used well, technology creates engaging lessons and lets children access teachers and learning from anywhere. It promotes independence and collaboration, skills their future lives will demand. It can transform education for poorer children and those with disabilities. Crucially, we cannot teach pupils to navigate misinformation — the defining challenge of their generation — by hiding the internet from them. An education built only on past methods risks producing an underskilled workforce, unprepared for the world they will inherit.\n\nFor teachers, I recognise the burden: equipment is expensive to buy and maintain, connections fail, and screens can weaken the trusting human relationship at the heart of teaching. But the answer is support and training, not removal. For our wider community, digitally literate school-leavers mean stronger local employers, safer online citizens and families who can help one another navigate modern life.\n\nSo let us choose balance over banishment: strict supervision, purposeful use, protected time for books and handwriting — and technology where it genuinely deepens learning. Our children deserve both wisdom and the tools of their century. Thank you. (about 300 words)",
  trap:"One-sided rant or copying text phrases caps content. Top bands evaluate both sides before judging, in speech register."},
 {q:"2–5",head:"Composition: choose ONE (model Q4)",marks:40,topic:"Composition",
  question:"Choose one, 350–450 words: Q2 describe person in unexpected place; Q3 describe waste/rubbish area; Q4 story including '…and they looked towards the stars…'; Q5 story where decision is made to leave. 16 content/structure + 24 style/accuracy.",
  steps:["Q2/Q3 descriptive: zoom in/out, senses, atmosphere, varied sentence lengths, no storyline needed.","Q4/Q5 narrative: hook opening, build tension, turning point, reflective ending; include set phrase exactly for Q4.","Model below is Q4 — adapt structure: loss, journey, stars as hope, resolution."],
  answer:"**Model — Q4 narrative**\n\nThe boat had been silent for three hours when Mara finally spoke. 'We should have turned back at the lighthouse.'\n\nHer grandfather did not answer. His hands, knotted and brown as rope, rested on the tiller, and the little fishing boat rose and fell on a sea the colour of slate. Behind them, the harbour lights had shrunk to a smudge. Ahead, there was nothing but water and the gathering dark. Mara thought of her mother on the quay, arms folded, saying what she always said: that the old man was chasing ghosts, that the fish had gone years ago, that one day the sea would keep him.\n\n'Grandad.' Her voice cracked. 'Please.'\n\nHe looked at her then, and something in his face softened. 'Your grandmother,' he said, 'used to sit exactly where you're sitting. She said the sea tells you when it's finished with you. It hasn't told me yet.'\n\nA wave slapped the hull, spraying them both. Mara laughed despite herself, tasting salt. For years she had imagined this trip as an ending — the last voyage, the final goodbye to a way of life. Now, shivering in her grandfather's spare oilskin, she understood it differently. He was not clinging to the past. He was teaching her how to read a world that changed: wind, current, cloud, patience.\n\nThe engine coughed, steadied. The first stars pricked through the dusk, faint as pinpoints, then brighter, until the whole sky seemed dusted with them. Her grandfather cut the engine. In the sudden quiet, the boat drifted, and they looked towards the stars, two small figures beneath an immense and indifferent heaven that somehow, that night, felt like company.\n\n'There,' he murmured. 'North Star. Whatever else moves, that stays. Remember it, and you'll always find your way home.'\n\nMara memorised its place above the mast. When they turned for harbour, she took the tiller herself, and her grandfather, for the first time, let her. (about 340 words — extend with description in exam to reach 350–450)",
  trap:"Answering two compositions, missing the exact set phrase in Q4, or writing description as story (and vice versa) loses marks. Plan ending before starting."}
 ]
};
};

SOLVED_LOADERS["0580"]=function(){
/* Solved data: Mathematics 0580 — own explanations from the official mark schemes. */
SOLVED_DATA["0580|2026|May/June|4|2"]={
 duration:"2 hours",totalMarks:100,
 strategy:[
  "100 marks in 120 minutes — just over **a minute a mark**. The first questions are quick wins; bank them fast.",
  "Show every step. Most marks are method marks: a correct method with one arithmetic slip still scores nearly full marks.",
  "Non-exact answers: **3 significant figures**, angles to **1 decimal place**. Keep full calculator values until the final line.",
  "For 'show that' questions, your working must arrive exactly at the given result — no gaps, no rounding in between.",
  "Sketch and label diagrams (pyramid, field, triangles). Naming the right-angled triangle is usually the first mark."
 ],
 cards:[
 {q:"1",head:"Isosceles triangle angles",marks:2,topic:"Angles",
  question:"Triangle ABC is isosceles with AB = AC. The angle at A is 30°. Find x, one of the base angles.",
  steps:["AB = AC, so the base angles at B and C are equal — both are x.","Angles in a triangle add to 180°: x = (180 − 30) ÷ 2."],
  answer:"x = (180 − 30) ÷ 2 = **75**",
  trap:"Answering 150 — that is the two base angles added together. Divide by 2."},
 {q:"2(a)",head:"Mode from a frequency table",marks:1,topic:"Statistics",
  question:"Books borrowed by 40 students: 0 books ×5, 1 ×14, 2 ×10, 3 ×8, 4 ×1, 5 ×2. Find the mode.",
  steps:["Mode = the value with the highest frequency. Frequency 14 is the biggest, and it belongs to 1 book."],
  answer:"Mode = **1**",
  trap:"Answering 14 — that is the frequency, not the number of books."},
 {q:"2(b)",head:"Median from a frequency table",marks:1,topic:"Statistics",
  question:"Same table: 0×5, 1×14, 2×10, 3×8, 4×1, 5×2 (40 students). Find the median.",
  steps:["40 students, so the median is between the 20th and 21st values.","Running totals: 5, then 19, then 29 — the 20th and 21st students both borrowed 2 books."],
  answer:"Median = **2**",
  trap:"Writing '2, 2' or averaging the middle two frequencies — both middle values are 2, so the median is just 2."},
 {q:"2(c)",head:"Mean from a frequency table",marks:3,topic:"Statistics",
  question:"Same table: 0×5, 1×14, 2×10, 3×8, 4×1, 5×2. Calculate the mean number of books.",
  steps:["Multiply each value by its frequency and add: 0×5 + 1×14 + 2×10 + 3×8 + 4×1 + 5×2 = 72.","Divide by the total frequency, 40."],
  answer:"Mean = 72 ÷ 40 = **1.8**",
  trap:"Dividing by 6 (the number of rows) instead of 40 students."},
 {q:"3",head:"Constructing a triangle",marks:2,topic:"Constructions",
  question:"In triangle ABC, AC = 10 cm and BC = 8.5 cm. Using ruler and compasses only, construct triangle ABC; AB is drawn for you.",
  steps:["Set compasses to 10 cm, centre A, draw an arc.","Set compasses to 8.5 cm, centre B, draw an arc crossing the first.","C is where the arcs cross — join AC and BC. Leave both arcs visible: they are the evidence."],
  answer:"Triangle completed with **two intersecting construction arcs** (radius 10 cm from A, radius 8.5 cm from B) and C at their intersection.",
  trap:"Measuring with a ruler and marking C without arcs — a correct triangle with no arcs loses a mark, and swapping the two radii puts C in the wrong place."},
 {q:"4",head:"Deposit then monthly payments",marks:3,topic:"Percentages",
  question:"A television costs $1260. Liesl pays a deposit of 35% of the cost, then monthly payments of $45.50 for the rest. Find the number of monthly payments.",
  steps:["Deposit = 35% of 1260 = $441.","Remaining = 1260 − 441 = $819.","Payments = 819 ÷ 45.50."],
  answer:"819 ÷ 45.50 = **18 monthly payments**",
  trap:"Dividing the full $1260 by 45.50 — the deposit is paid first and is not part of the monthly payments."},
 {q:"5",head:"Vector translation of a point",marks:2,topic:"Vectors",
  question:"P is the point (−3, 5) and vector PQ = (8, −3). Find the coordinates of Q.",
  steps:["Add the vector to P: x-coordinate −3 + 8, y-coordinate 5 + (−3)."],
  answer:"Q = **(5, 2)**",
  trap:"Subtracting the vector, or adding 8 to the y-coordinate — top number moves x, bottom number moves y."},
 {q:"6",head:"Perimeter of a semicircle",marks:3,topic:"Circles",
  question:"A semicircle has a diameter of 15.8 cm. Calculate its perimeter.",
  steps:["Curved part = half the circumference = ½ × π × 15.8 = 24.8 cm.","Perimeter also includes the straight diameter: add 15.8."],
  answer:"Perimeter = ½π(15.8) + 15.8 = **40.6 cm**",
  trap:"Forgetting the diameter — the perimeter of a semicircle is the curve plus the straight edge."},
 {q:"7(a)",head:"Compound interest, forward",marks:2,topic:"Compound interest",
  question:"Tom invests $2500 at 4.4% per year compound interest. Calculate the value after 6 years.",
  steps:["Multiplier each year = 1 + 4.4/100 = 1.044.","Value = 2500 × 1.044⁶."],
  answer:"2500 × 1.044⁶ = **$3237** (to the nearest dollar)",
  trap:"Giving the interest only ($737) — the question asks for the value of the investment."},
 {q:"7(b)",head:"Compound interest, find the rate",marks:3,topic:"Compound interest",
  question:"Behnaz invests $4500 at r% per year compound interest. After 5 years it is worth $5420. Calculate r.",
  steps:["4500 × m⁵ = 5420, where m is the yearly multiplier.","m⁵ = 5420 ÷ 4500 = 1.2044…, so m = 1.2044^(1/5) = 1.0379.","r = (1.0379 − 1) × 100."],
  answer:"r = **3.79**",
  trap:"Dividing the total growth by 5 — compound growth needs the fifth root, not simple division."},
 {q:"8(a)",head:"Completing a cubic table",marks:3,topic:"Graphs",
  question:"Complete the table for y = x³ − 2x² − 2 at x = −1, x = 1 and x = 2.5 (values to 1 decimal place).",
  steps:["Substitute each x carefully, keeping signs: x = −1 gives −1 − 2 − 2.","x = 1 gives 1 − 2 − 2. x = 2.5 gives 15.625 − 12.5 − 2."],
  answer:"• x = −1 → y = **−5**\n• x = 1 → y = **−3**\n• x = 2.5 → y = **1.1**",
  trap:"(−1)³ = −1, not +1, and (−1)² = +1 — sign slips here poison the whole graph."},
 {q:"8(b)",head:"Drawing the cubic graph",marks:4,topic:"Graphs",
  question:"Draw the graph of y = x³ − 2x² − 2 for −1 ≤ x ≤ 3.",
  steps:["Plot all nine points from the table, including your three new ones.","Join with one smooth curve — cubic shape: rising, dipping to a minimum near x = 1.3, then rising steeply to (3, 7).","No straight-line segments, no feathering."],
  answer:"A **smooth cubic curve** through (−1, −5), (−0.5, −2.6), (0, −2), (0.5, −2.4), (1, −3), (1.5, −3.1), (2, −2), (2.5, 1.1), (3, 7).",
  trap:"Joining points with a ruler. A cubic is a curve — straight segments lose accuracy marks."},
 {q:"8(c)",head:"Solving with a straight line",marks:4,topic:"Graphs",
  question:"By drawing a suitable straight line, solve x³ − 2x² − x + 1 = 0.",
  steps:["Rearrange so the cubic you graphed is on one side: x³ − 2x² − 2 = x − 3.","Draw the line y = x − 3 on the same grid (through (0, −3) and (2, −1)).","The solutions are the x-coordinates where the line crosses the curve — there are three."],
  answer:"x ≈ **−0.8** or x ≈ **0.55** or x ≈ **2.3**",
  trap:"Drawing y = −3 or reading off y-values. The line is y = x − 3 and you read the x-coordinates of the crossings."},
 {q:"9",head:"Solving a fraction equation",marks:3,topic:"Algebra",
  question:"Solve (w + 8)/4 = (2w − 3)/3.",
  steps:["Cross-multiply to kill the fractions: 3(w + 8) = 4(2w − 3).","Expand: 3w + 24 = 8w − 12.","Collect: 24 + 12 = 8w − 3w, so 36 = 5w."],
  answer:"w = 36/5 = **7.2**",
  trap:"Forgetting brackets when expanding — 3(w + 8) is 3w + 24, not 3w + 8."},
 {q:"10(a)",head:"Percentages of the remainder",marks:2,topic:"Percentages",
  question:"10% of Yasmin's coins are gold. 25% of the remaining coins are silver. The other 54 coins are copper. Calculate the number of silver coins.",
  steps:["Copper is 75% of the remaining 90%, so copper = 0.75 × 0.90 = 67.5% of the total.","54 coins is 67.5%, so 1% is 0.8 coins and the total is 80.","Silver = 25% of the remaining 72 coins."],
  answer:"Silver coins = **18**",
  trap:"Taking 25% of the whole collection — it is 25% of the remainder after gold is removed."},
 {q:"10(b)",head:"Total number of coins",marks:2,topic:"Percentages",
  question:"Using the same information, calculate the total number of coins.",
  steps:["54 copper coins = 67.5% of the total.","Total = 54 ÷ 0.675."],
  answer:"Total = **80 coins** (8 gold, 18 silver, 54 copper)",
  trap:"Adding 10% + 25% and calling copper 65% — the second percentage is of the remainder, so copper is 67.5%."},
 {q:"11",head:"Right-angled triangle, tangent",marks:2,topic:"Trigonometry",
  question:"In right-angled triangle WXY, the angle at W is 29°, WX = 12.4 cm (adjacent to the angle) and XY is opposite the angle. Calculate XY.",
  steps:["Opposite and adjacent with an angle → tangent.","tan 29° = XY ÷ 12.4, so XY = 12.4 × tan 29°."],
  answer:"XY = **6.87 cm**",
  trap:"Using sine or cosine — label opposite/adjacent/hypotenuse first, then pick the ratio."},
 {q:"12",head:"Repeated percentage decrease",marks:3,topic:"Exponential decay",
  question:"A radioactive substance has mass 150 g on 10 January. Each day the mass decreases by 5%. Find the date when the mass is first recorded as less than 96 g.",
  steps:["After n days: mass = 150 × 0.95ⁿ.","Try values: after 8 days, 150 × 0.95⁸ = 99.5 g (still above 96).","After 9 days, 150 × 0.95⁹ = 94.5 g (below 96). 10 January + 9 days."],
  answer:"**19 January**",
  trap:"Subtracting 5% of 150 every day — each day's 5% is of the new, smaller mass. Use the multiplier 0.95ⁿ."},
 {q:"13",head:"Inverse proportion",marks:3,topic:"Proportion",
  question:"y is inversely proportional to x. When x = 6, y = 10.5. Find y when x = 9.",
  steps:["Inverse proportion: y = k/x, so k = x × y = 6 × 10.5 = 63.","When x = 9: y = 63 ÷ 9."],
  answer:"y = **7**",
  trap:"Treating it as direct proportion (y grows with x) — inverse means the product xy stays constant."},
 {q:"14",head:"Reflex angle from cosine",marks:2,topic:"Trigonometry",
  question:"cos x = 0.41. Find the reflex angle x.",
  steps:["Acute angle: cos⁻¹(0.41) = 65.8°.","Cosine repeats symmetrically: the other solution in 0–360° is 360 − 65.8."],
  answer:"x = **294.2°**",
  trap:"Giving 65.8° — that is the acute angle; the question asks for the reflex one (over 180°)."},
 {q:"15",head:"Adding algebraic fractions",marks:3,topic:"Algebra",
  question:"Write 8/(x + 2) + 3/(x − 4) as a single fraction in its simplest form.",
  steps:["Common denominator: (x + 2)(x − 4).","Numerator: 8(x − 4) + 3(x + 2) = 8x − 32 + 3x + 6 = 11x − 26."],
  answer:"**(11x − 26) / ((x + 2)(x − 4))**",
  trap:"Adding numerators and denominators separately, or forgetting to multiply each numerator by the other denominator."},
 {q:"16(a)",head:"Planes of symmetry of a pyramid",marks:1,topic:"3D geometry",
  question:"ABCDE is a square-based pyramid with apex A above the centre of base BCDE. Write down the number of planes of symmetry.",
  steps:["A square base has 4 lines of symmetry, and each gives a vertical plane through the apex."],
  answer:"**4 planes of symmetry**",
  trap:"Counting a horizontal plane — the apex means top and bottom are not mirror images."},
 {q:"16(b)",head:"Volume of a pyramid",marks:2,topic:"3D geometry",
  question:"Base BC = 16.5 cm and vertical height AF = 28 cm. Calculate the volume of the pyramid.",
  steps:["Volume of pyramid = ⅓ × base area × vertical height.","= ⅓ × 16.5² × 28."],
  answer:"Volume = **2541 cm³**",
  trap:"Forgetting the ⅓, or using a sloping edge as the height — AF is the perpendicular height."},
 {q:"16(c)",head:"Sloping edge of the pyramid",marks:4,topic:"3D geometry",
  question:"Calculate AB, the sloping edge from apex A to corner B of the base.",
  steps:["F is the centre of the base. BF is half the base diagonal: BF² = 8.25² + 8.25² = 136.125, so BF = 11.67 cm.","Triangle AFB is right-angled at F: AB² = AF² + BF² = 28² + 136.125 = 920.125.","AB = √920.125."],
  answer:"AB = **30.3 cm**",
  trap:"Using half the side (8.25) instead of half the diagonal for BF — B is a corner, so the horizontal distance is to the corner."},
 {q:"16(d)",head:"Angle between edge and base",marks:2,topic:"3D geometry",
  question:"Calculate the angle between AB and the base BCDE.",
  steps:["The angle between a line and a plane is the angle in the right-angled triangle AFB, at B.","tan(angle) = opposite/adjacent = AF ÷ BF = 28 ÷ 11.67."],
  answer:"Angle = tan⁻¹(28 ÷ 11.67) = **67.4°**",
  trap:"Measuring the angle at A, or against a side of the base — project AB onto the base first: the projection is FB."},
 {q:"17(a)",head:"Evaluating a function",marks:1,topic:"Functions",
  question:"f(x) = 20 − 3x, g(x) = 64/2ˣ, h(x) = 7 + 2x. Find f(4).",
  steps:["Substitute x = 4: 20 − 3 × 4."],
  answer:"f(4) = **8**",
  trap:"20 − 34 — the 3 multiplies the 4, it is not the number 34."},
 {q:"17(b)",head:"Inverse function",marks:2,topic:"Functions",
  question:"Find h⁻¹(x) where h(x) = 7 + 2x.",
  steps:["Write y = 7 + 2x and make x the subject: y − 7 = 2x, so x = (y − 7)/2.","Swap back: h⁻¹(x) = (x − 7)/2."],
  answer:"h⁻¹(x) = **(x − 7)/2**",
  trap:"Writing x − 7/2 without brackets — the whole of x − 7 is divided by 2."},
 {q:"17(c)",head:"Composite function gg(5)",marks:2,topic:"Functions",
  question:"Find gg(5) where g(x) = 64/2ˣ.",
  steps:["Inside first: g(5) = 64 ÷ 2⁵ = 64 ÷ 32 = 2.","Then g(2) = 64 ÷ 2² = 64 ÷ 4."],
  answer:"gg(5) = **16**",
  trap:"Reading g(x) as 64/(2x) — it is 64 divided by 2 to the power x."},
 {q:"17(d)",head:"Solving with an inverse function",marks:2,topic:"Functions",
  question:"Solve g⁻¹(x) = 8 where g(x) = 64/2ˣ.",
  steps:["Undo both sides with g: x = g(8).","g(8) = 64 ÷ 2⁸ = 64 ÷ 256."],
  answer:"x = **1/4** (0.25)",
  trap:"Trying to find g⁻¹ first — applying g to both sides is one step."},
 {q:"18(a)",head:"Area with ½ab sin C",marks:1,topic:"Trigonometry",
  question:"Triangle ABC has sides AB = x and BC = 2x with included angle 30° at B. Show that its area is ½x² cm².",
  steps:["Area = ½ × (side) × (side) × sin(included angle) = ½ × x × 2x × sin 30°.","sin 30° = ½, so area = ½ × 2x² × ½ = ½x²."],
  answer:"Area = ½(x)(2x)sin 30° = **½x² cm²** ✓",
  trap:"Using ½ × base × height with x as the height — the height needs sin 30°, which is where the extra ½ comes from."},
 {q:"18(b)",head:"Equating two triangle areas",marks:3,topic:"Algebra",
  question:"Triangle DEF is right-angled with legs (2x − 6) and (x − 4). Its area equals the area of triangle ABC. Show that x² − 14x + 24 = 0.",
  steps:["Area of DEF = ½(2x − 6)(x − 4). Set equal to ½x².","Multiply both sides by 2: x² = (2x − 6)(x − 4) = 2x² − 14x + 24.","Bring everything to one side: 0 = x² − 14x + 24."],
  answer:"½x² = ½(2x − 6)(x − 4) → x² = 2x² − 14x + 24 → **x² − 14x + 24 = 0** ✓",
  trap:"Expanding (2x − 6)(x − 4) wrongly — it is 2x² − 8x − 6x + 24 = 2x² − 14x + 24."},
 {q:"18(c)",head:"Factorising, then rejecting a root",marks:4,topic:"Algebra",
  question:"By factorising x² − 14x + 24 = 0, find the area of triangle ABC.",
  steps:["Factorise: (x − 2)(x − 12) = 0, so x = 2 or x = 12.","Reject x = 2: it makes the leg (x − 4) negative, impossible for a length.","Area = ½x² with x = 12."],
  answer:"x = 12, so area = ½ × 144 = **72 cm²**",
  trap:"Using x = 2 and answering 2 cm² — always check roots against the geometry; lengths must be positive."},
 {q:"19(a)",head:"Estimated mean, grouped data",marks:4,topic:"Statistics",
  question:"Time in a shop (minutes): 0<t≤5 ×3, 5<t≤10 ×18, 10<t≤20 ×13, 20<t≤40 ×6. Calculate an estimate of the mean.",
  steps:["Use midpoints: 2.5, 7.5, 15, 30.","Σft = 3×2.5 + 18×7.5 + 13×15 + 6×30 = 7.5 + 135 + 195 + 180 = 517.5.","Divide by 40 customers."],
  answer:"Estimated mean = 517.5 ÷ 40 = **12.9 minutes**",
  trap:"Using class widths (5, 5, 10, 20) or upper bounds instead of midpoints."},
 {q:"19(b)",head:"Histogram bar heights",marks:3,topic:"Statistics",
  question:"Complete the histogram (frequency density against time) for the same table.",
  steps:["Frequency density = frequency ÷ class width.","5–10: 18 ÷ 5 = 3.6. 10–20: 13 ÷ 10 = 1.3. 20–40: 6 ÷ 20 = 0.3.","Draw each bar to its density height across its full class width."],
  answer:"Bar heights (frequency densities): 0–5 → **0.6**, 5–10 → **3.6**, 10–20 → **1.3**, 20–40 → **0.3**",
  trap:"Plotting frequency as the height — with unequal class widths the height must be frequency density, so area represents frequency."},
 {q:"20(a)",head:"Reverse bearing",marks:1,topic:"Bearings",
  question:"In field ABCD, the bearing of B from A is 77°. Find the bearing of A from B.",
  steps:["Reverse bearings differ by 180°: 77 + 180."],
  answer:"Bearing of A from B = **257°**",
  trap:"Giving 77° again, or subtracting from 360 — reverse bearing is always ±180°."},
 {q:"20(b)",head:"Cosine rule for CD",marks:3,topic:"Trigonometry",
  question:"AC = 86.8 m, AD = 38.2 m and angle CAD = 79°. Calculate CD.",
  steps:["Two sides and the included angle → cosine rule.","CD² = 38.2² + 86.8² − 2 × 38.2 × 86.8 × cos 79° = 7728.","CD = √7728."],
  answer:"CD = **87.9 m**",
  trap:"Forgetting the square root at the end, or using the sine rule when no side–angle pair is complete."},
 {q:"20(c)",head:"Shortest distance from B to AC",marks:6,topic:"Trigonometry",
  question:"AB = 50.3 m, AC = 86.8 m and angle ABC = 112°. Calculate the shortest distance from B to the footpath AC.",
  steps:["Shortest distance = perpendicular distance from B to line AC.","First find angle ACB with the sine rule: sin(ACB)/50.3 = sin 112°/86.8, giving angle ACB = 32.5°.","Angle BAC = 180 − 112 − 32.5 = 35.5°.","In the right-angled triangle from B to AC: distance = AB × sin(BAC) = 50.3 × sin 35.5°."],
  answer:"Shortest distance = **29.2 m**",
  trap:"Measuring along AB or BC — 'shortest' always means perpendicular to AC, and it needs angle BAC first."},
 {q:"21",head:"Lower bound of density",marks:3,topic:"Bounds",
  question:"A metal cuboid has volume 22 cm³ (nearest cm³) and mass 140 g (nearest 10 g). Calculate the lower bound of its density.",
  steps:["Density = mass ÷ volume. Lower bound needs smallest mass and largest volume.","Mass lower bound = 140 − 5 = 135 g. Volume upper bound = 22 + 0.5 = 22.5 cm³.","Lower bound = 135 ÷ 22.5."],
  answer:"Lower bound of density = **6 g/cm³**",
  trap:"Using 135 ÷ 21.5 (both lower bounds) — for a lower bound of a quotient, the denominator takes its upper bound."},
 {q:"22",head:"Simplifying an algebraic fraction",marks:3,topic:"Algebra",
  question:"Write (8x² + 24x)/(2x² − 18) as a single fraction in its simplest form.",
  steps:["Factorise top: 8x(x + 3). Factorise bottom: 2(x² − 9) = 2(x − 3)(x + 3).","Cancel the common factor (x + 3) and the 2."],
  answer:"**4x/(x − 3)**",
  trap:"Cancelling x terms or the x² before factorising — only common factors cancel, never terms in a sum."}
 ]
};
SOLVED_DATA["0580|2026|May/June|2|2"]={
 duration:"2 hours",totalMarks:100,
 strategy:[
  "Non-calculator: every answer must be reachable by hand. If your working needs a calculator, there is a smarter route — factorise, cancel, or use exact values.",
  "100 marks in 120 minutes. Short questions first, but do not rush the exact-value and surd questions — they are free marks if you know them.",
  "Leave answers exact: fractions, surds and multiples of π, simplified. Decimals lose marks where exact form is asked.",
  "For transformations and regions, the drawing is the answer — use a ruler, label clearly, and for 'describe fully' give type + angle/direction + centre/line.",
  "Circle theorems: name the theorem for every step. The reasons carry as many marks as the angle."
 ],
 cards:[
 {q:"1(a)",head:"Plotting a scatter point",marks:1,topic:"Statistics",
  question:"Scatter diagram: fuel consumption (litres/100 km) against CO₂ emissions (g/km) for 10 cars. Plot the point for a car using 6.2 litres/100 km with emissions 162 g/km.",
  steps:["x first: across to 6.2. Then up to 162. Mark a clear cross."],
  answer:"Point plotted at **(6.2, 162)**.",
  trap:"Swapping the coordinates — fuel consumption is the x-axis."},
 {q:"1(b)",head:"Type of correlation",marks:1,topic:"Statistics",
  question:"What type of correlation does the scatter diagram show?",
  steps:["As fuel consumption rises, emissions rise too — points slope upwards."],
  answer:"**Positive correlation**",
  trap:"'Strong' or 'weak' alone — the mark is for positive."},
 {q:"1(c)",head:"Line of best fit",marks:1,topic:"Statistics",
  question:"Draw a line of best fit on the scatter diagram.",
  steps:["One ruled straight line through the middle of the cloud, with roughly as many points above as below.","It should follow the trend, not join the first and last points."],
  answer:"A **ruled straight line** through the centre of the points, sloping upwards.",
  trap:"A line through the origin or through two plotted points — best fit balances all the points."},
 {q:"1(d)",head:"Estimating from the line",marks:1,topic:"Statistics",
  question:"Paulo's car has CO₂ emissions of 140 g/km. Use your line of best fit to estimate its fuel consumption.",
  steps:["Go across from 140 on the emissions axis to your line, then straight down to the fuel axis."],
  answer:"About **5.2 litres/100 km** (read from your own line).",
  trap:"Reading from a plotted point instead of the line of best fit."},
 {q:"2(a)",head:"Area of an open-box net",marks:3,topic:"Mensuration",
  question:"The diagram shows an accurate net of an open cuboid box; all dimensions are whole centimetres. The box measures 5 cm by 3 cm with height 2 cm. Find the total area of the net.",
  steps:["Open box = base + 4 sides, no lid.","Base 5 × 3 = 15. Two long sides 2 × (5 × 2) = 20. Two short sides 2 × (3 × 2) = 12.","Add them."],
  answer:"Area = 15 + 20 + 12 = **47 cm²**",
  trap:"Including a lid (62 cm²) — the box is open, so there are five faces, not six."},
 {q:"2(b)",head:"Volume of the box",marks:2,topic:"Mensuration",
  question:"Find the volume of the open box (5 cm by 3 cm, height 2 cm).",
  steps:["Volume of cuboid = length × width × height."],
  answer:"Volume = 5 × 3 × 2 = **30 cm³**",
  trap:"Using the net area as a length — volume needs the three dimensions."},
 {q:"3",head:"Reciprocal of a mixed number",marks:2,topic:"Fractions",
  question:"Find the reciprocal of 3⅓, as a fraction in its simplest form.",
  steps:["First write it as an improper fraction: 3⅓ = 10/3.","Reciprocal = flip it."],
  answer:"Reciprocal = **3/10**",
  trap:"Flipping 3⅓ digit by digit — convert to 10/3 first, then flip."},
 {q:"4",head:"Dividing fractions",marks:2,topic:"Fractions",
  question:"Work out 1/6 ÷ 2/7.",
  steps:["Keep, change, flip: 1/6 × 7/2.","Multiply tops and bottoms: 7/12."],
  answer:"1/6 ÷ 2/7 = **7/12**",
  trap:"Flipping the first fraction instead of the second."},
 {q:"5(a)(i)",head:"Translation by a vector",marks:2,topic:"Transformations",
  question:"Draw the image of shape A after a translation by the vector (−2, 5).",
  steps:["Every vertex moves 2 left and 5 up.","Shape A has vertices (−4, 2), (−2, 2), (−2, 0), (−3, 0) — apply the move to each."],
  answer:"Image vertices: **(−6, 7), (−4, 7), (−4, 5), (−5, 5)**.",
  trap:"Moving right for −2 — negative x-component means left."},
 {q:"5(a)(ii)",head:"Reflection in y = x",marks:2,topic:"Transformations",
  question:"Draw the image of shape A after a reflection in the line y = x.",
  steps:["Reflection in y = x swaps the coordinates: (x, y) → (y, x).","Apply to each vertex of A."],
  answer:"Image vertices: **(2, −4), (2, −2), (0, −2), (0, −3)**.",
  trap:"Reflecting in y = −x, which also changes signs — y = x only swaps."},
 {q:"5(b)",head:"Describing a transformation fully",marks:3,topic:"Transformations",
  question:"Describe fully the single transformation that maps shape A onto shape B.",
  steps:["Shape B is the same size, turned — so it is a rotation.","Find the centre by joining corresponding points: it is (3, 3). The turn is a quarter turn anticlockwise.","Full description = type + angle + direction + centre."],
  answer:"**Rotation, 90° anticlockwise, centre (3, 3)**.",
  trap:"'Turn' or missing the centre — each missing detail loses a mark."},
 {q:"6(a)",head:"Substituting a surd",marks:2,topic:"Algebra",
  question:"E = 5c² − d². Find E when c = √18 and d = 2.",
  steps:["c² = (√18)² = 18. d² = 4.","E = 5 × 18 − 4."],
  answer:"E = **86**",
  trap:"Squaring √18 to get 324 — squaring a square root gives back the number inside."},
 {q:"6(b)",head:"Rearranging a formula",marks:3,topic:"Algebra",
  question:"Rearrange E = 5c² − d² to write c in terms of E and d.",
  steps:["Isolate the c term: E + d² = 5c².","Divide by 5: c² = (E + d²)/5.","Square root both sides."],
  answer:"c = **√((E + d²)/5)**",
  trap:"Rooting before dividing, or letting the root sign cover only part of the fraction — it covers the whole (E + d²)/5."},
 {q:"7",head:"Factorising with a common factor",marks:2,topic:"Algebra",
  question:"Factorise 6wx − 4xy.",
  steps:["Common factors: 2 and x, so take out 2x.","6wx ÷ 2x = 3w; −4xy ÷ 2x = −2y."],
  answer:"**2x(3w − 2y)**",
  trap:"Stopping at 2(3wx − 2xy) — x is still common inside the bracket."},
 {q:"8",head:"Exact trigonometric values",marks:2,topic:"Trigonometry",
  question:"Complete using values from the list: cos 45° = …, tan 60° = …",
  steps:["Memorise the exact-value table: cos 45° = 1/√2, tan 60° = √3."],
  answer:"cos 45° = **1/√2**, tan 60° = **√3**",
  trap:"Writing decimals (0.707, 1.73) — exact values only in a non-calculator paper."},
 {q:"9(a)",head:"Prime factorisation",marks:2,topic:"Number",
  question:"Write 63 as a product of its prime factors.",
  steps:["63 = 7 × 9 = 7 × 3 × 3."],
  answer:"63 = **3² × 7**",
  trap:"Stopping at 7 × 9 — 9 is not prime."},
 {q:"9(b)",head:"Lowest common multiple",marks:2,topic:"Number",
  question:"Find the LCM of 63 and 42.",
  steps:["63 = 3² × 7. 42 = 2 × 3 × 7.","LCM takes the highest power of each prime: 2 × 3² × 7."],
  answer:"LCM = **126**",
  trap:"Multiplying 63 × 42 — that is a common multiple, not the lowest."},
 {q:"9(c)",head:"HCF with algebra",marks:2,topic:"Number",
  question:"Find the HCF of 63a⁵c² and 42a²c⁵.",
  steps:["Numbers: HCF of 63 and 42 is 21.","Letters: take the lowest power of each — a² and c²."],
  answer:"HCF = **21a²c²**",
  trap:"Taking the highest powers (that is the LCM rule) — HCF takes the lowest."},
 {q:"10",head:"Recurring decimal to fraction",marks:3,topic:"Fractions",
  question:"Write 0.7333… (the 3 recurs) as a fraction in its simplest form.",
  steps:["Let x = 0.7333…. Then 10x = 7.333… and 100x = 73.333….","Subtract: 100x − 10x = 73.333… − 7.333… = 66, so 90x = 66.","Simplify 66/90."],
  answer:"0.7333… = **11/15**",
  trap:"Treating it as 73/99 — only the 3 recurs, not the 73."},
 {q:"11",head:"Sides of a regular polygon",marks:2,topic:"Angles",
  question:"Find the number of sides of a regular polygon with interior angle 140°.",
  steps:["Exterior angle = 180 − 140 = 40°.","Number of sides = 360 ÷ exterior angle."],
  answer:"360 ÷ 40 = **9 sides**",
  trap:"Dividing 360 by 140 — use the exterior angle."},
 {q:"12(a)",head:"Drawing four lines",marks:5,topic:"Graphs and inequalities",
  question:"Draw the lines x = 8, y = 2, x + y = 8 and 2y − x = 4.",
  steps:["x = 8 is vertical; y = 2 is horizontal.","x + y = 8 passes through (0, 8) and (8, 0).","2y − x = 4 → y = ½x + 2, through (0, 2) and (8, 6).","Rule all four lines solid."],
  answer:"Four **solid ruled lines**: vertical x = 8, horizontal y = 2, diagonal x + y = 8, and y = ½x + 2.",
  trap:"Dashed lines — inequalities here include equality (≤, ≥), so lines are solid."},
 {q:"12(b)",head:"Region satisfying inequalities",marks:2,topic:"Graphs and inequalities",
  question:"Region R satisfies x ≤ 8, y ≥ 2, x + y ≥ 8 and 2y − x ≤ 4. Shade the unwanted regions and label R.",
  steps:["Test a point or read each inequality: left of x = 8, above y = 2, above-right of x + y = 8, below 2y − x = 4.","The overlap is the small region bounded by all four lines — leave it unshaded and label it R."],
  answer:"**R** is the unshaded region satisfying all four: left of x = 8, above y = 2, on the far side of x + y = 8 from the origin, and below 2y − x = 4.",
  trap:"Shading R itself — the instruction is to shade the unwanted regions."},
 {q:"13",head:"Arc length in terms of π",marks:2,topic:"Circles",
  question:"A sector has angle 90° and radius 12 cm. Calculate the arc length, in terms of π.",
  steps:["Arc = fraction of circumference: 90/360 × 2π × 12.","= ¼ × 24π."],
  answer:"Arc length = **6π cm**",
  trap:"Using the area formula, or giving a decimal — 'in terms of π' means leave π in."},
 {q:"14(a)",head:"Terms from an nth term",marks:2,topic:"Sequences",
  question:"The nth term is n² − 3. Write down the first three terms.",
  steps:["n = 1: 1 − 3. n = 2: 4 − 3. n = 3: 9 − 3."],
  answer:"**−2, 1, 6**",
  trap:"Starting at n = 0 — sequences start at n = 1."},
 {q:"14(b)",head:"Geometric sequence nth term",marks:2,topic:"Sequences",
  question:"Find the nth term of 4, 12, 36, 108, …",
  steps:["Each term multiplies by 3, so the nth term involves 3ⁿ.","Check: 4 × 3ⁿ⁻¹ gives 4, 12, 36, 108 for n = 1, 2, 3, 4."],
  answer:"nth term = **4 × 3ⁿ⁻¹**",
  trap:"Writing 4 × 3ⁿ — test n = 1: it must give the first term, 4."},
 {q:"15",head:"Circle theorems with reasons",marks:5,topic:"Circle theorems",
  question:"A, B, C, D are points on a circle; EF is a tangent at A. Angle ADB = 20° and angle BCD = 75°. Find angle EAD, giving a reason for each step.",
  steps:["Opposite angles of a cyclic quadrilateral sum to 180°: angle BAD = 180 − 75 = 105°.","Alternate segment theorem: angle between tangent FA and chord AB equals angle in the alternate segment, angle BAF = angle ADB = 20°.","EAF is a straight line: angle EAD = 180 − 105 − 20."],
  answer:"angle EAD = **55°**\n• angle BAD = 105° (opposite angles of a cyclic quadrilateral sum to 180°)\n• angle BAF = 20° (alternate segment theorem)\n• angle EAD = 180 − 105 − 20 = 55° (angles on a straight line)",
  trap:"Abbreviating the reasons ('alt seg') — write each theorem name in full; the reasons are worth marks."},
 {q:"16",head:"Radius of a sphere, estimating π",marks:2,topic:"Mensuration",
  question:"The volume of a sphere is 500 cm³. Using π ≈ 3, estimate the radius.",
  steps:["V = 4/3 πr³ ≈ 4/3 × 3 × r³ = 4r³.","4r³ = 500, so r³ = 125."],
  answer:"r = **5 cm**",
  trap:"Forgetting the cube root — r³ = 125 means r = 5, not 125."},
 {q:"17(a)",head:"Expanding with surds",marks:2,topic:"Surds",
  question:"Expand and simplify (4 − √7)(3 + 2√7).",
  steps:["Multiply out: 12 + 8√7 − 3√7 − 2×7.","Collect: 12 − 14 = −2 and 8√7 − 3√7 = 5√7."],
  answer:"**−2 + 5√7**",
  trap:"√7 × 2√7 = 2 × 7 = 14, not 2√49 left unsimplified or 2√7."},
 {q:"17(b)",head:"Rationalising the denominator",marks:3,topic:"Surds",
  question:"Rationalise the denominator and simplify 2/(3 − √5).",
  steps:["Multiply top and bottom by the conjugate (3 + √5).","Denominator: 9 − 5 = 4. Numerator: 2(3 + √5) = 6 + 2√5.","Simplify  (6 + 2√5)/4 by dividing by 2."],
  answer:"**(3 + √5)/2**",
  trap:"Multiplying by (3 − √5) again — use the conjugate with the opposite sign."},
 {q:"18(a)",head:"Same even number, with replacement",marks:3,topic:"Probability",
  question:"Tiles: 1, 2, 2, 3, 3, 4, 4, 4, 4, 4. Two tiles are picked with replacement. Find the probability they show the same even number.",
  steps:["Same even means both 2s or both 4s.","Both 2s: (2/10) × (2/10) = 4/100. Both 4s: (5/10) × (5/10) = 25/100.","Add them (or)."],
  answer:"Probability = 4/100 + 25/100 = **29/100**",
  trap:"Including both 3s or both 1s — it must be the same even number."},
 {q:"18(b)",head:"Three tiles summing to 11",marks:3,topic:"Probability",
  question:"Three tiles are picked without replacement from the same 10 tiles. Find the probability their sum is 11.",
  steps:["The only way to make 11 is 3 + 4 + 4.","In order 3,4,4: (2/10) × (5/9) × (4/8) = 40/720.","The 3 can be in any of 3 positions, so multiply by 3: 120/720."],
  answer:"Probability = **1/6**",
  trap:"Forgetting the three orders, or using replacement denominators (10, 10, 10) — tiles are not replaced."},
 {q:"19",head:"Expanding three brackets",marks:3,topic:"Algebra",
  question:"Expand and simplify (3x + 1)(x + 4)(x − 2).",
  steps:["First pair: (x + 4)(x − 2) = x² + 2x − 8.","Multiply by (3x + 1): 3x(x² + 2x − 8) + 1(x² + 2x − 8) = 3x³ + 6x² − 24x + x² + 2x − 8.","Collect like terms."],
  answer:"**3x³ + 7x² − 22x − 8**",
  trap:"Multiplying all three brackets term-by-term in one go — do one pair first."},
 {q:"20",head:"Similar bottles, volume ratio",marks:3,topic:"Similarity",
  question:"Two bottles are similar. Volumes are 216 cm³ (larger) and 27 cm³ (smaller). The larger height is 10 cm; find the smaller height h.",
  steps:["Volume ratio = 216 : 27 = 8 : 1.","Length ratio = cube root of volume ratio = 2 : 1.","So h = 10 ÷ 2."],
  answer:"h = **5 cm**",
  trap:"Using the volume ratio directly on lengths — cube-root it first (areas take the square root)."},
 {q:"21(a)",head:"Completing the square",marks:2,topic:"Algebra",
  question:"Write x² + 8x − 7 in the form (x + a)² + b.",
  steps:["Half of 8 is 4: (x + 4)² = x² + 8x + 16.","We need −7, so subtract 23: (x + 4)² − 23."],
  answer:"**(x + 4)² − 23**",
  trap:"Writing (x + 4)² − 7 — expanding must give back −7, and 16 − 23 = −7."},
 {q:"21(b)",head:"Turning point",marks:1,topic:"Graphs",
  question:"Write down the turning point of y = x² + 8x − 7.",
  steps:["From (x + 4)² − 23, the minimum is where x + 4 = 0."],
  answer:"Turning point **(−4, −23)**",
  trap:"(4, −23) — the x-coordinate is −a, not a."},
 {q:"22(a)(i)",head:"Vector along a diagonal",marks:2,topic:"Vectors",
  question:"OABC is a parallelogram, OA = a, OC = c. P is on AC with AP : PC = 1 : 4. Find AP in terms of a and c.",
  steps:["AC = AO + OC = −a + c.","AP is 1 part of 5 along AC: AP = ⅕(c − a)."],
  answer:"AP = **⅕(c − a)**",
  trap:"Using ¼ — the ratio 1 : 4 splits AC into 5 parts, so AP is one fifth."},
 {q:"22(a)(ii)",head:"Position vector of P",marks:1,topic:"Vectors",
  question:"Find OP in terms of a and c.",
  steps:["OP = OA + AP = a + ⅕(c − a) = (4a + c)/5."],
  answer:"OP = **(4a + c)/5**",
  trap:"Forgetting to simplify — collect the a terms: a − a/5 = 4a/5."},
 {q:"22(b)",head:"Proving points are collinear",marks:2,topic:"Vectors",
  question:"Q is on AB with AQ = ¼c (vector). Show that O, P and Q lie in a straight line.",
  steps:["OQ = OA + AQ = a + ¼c = (4a + c)/4.","OP = (4a + c)/5, so OQ = 5/4 × OP — OQ is a multiple of OP.","They share the point O, so O, P and Q are collinear."],
  answer:"OQ = (4a + c)/4 and OP = (4a + c)/5, so **OQ = 5/4 OP**. OQ is parallel to OP and they share point O, so **O, P and Q are collinear** ✓",
  trap:"Only showing parallel — collinear also needs the common point stated."},
 {q:"23(a)",head:"Gradient of a tangent",marks:3,topic:"Differentiation",
  question:"y = 2x² − 11x + 12. Find the gradient of the tangent at x = 2.",
  steps:["Differentiate: dy/dx = 4x − 11.","Substitute x = 2: 8 − 11."],
  answer:"Gradient = **−3**",
  trap:"Substituting x = 2 into the original curve — that gives the y-value, not the gradient."},
 {q:"23(b)",head:"Perpendicular line equation",marks:4,topic:"Differentiation",
  question:"Line L passes through the point on the curve at x = 2 and is perpendicular to the tangent there. Find the equation of L.",
  steps:["Point: y = 2(4) − 22 + 12 = −2, so (2, −2).","Perpendicular gradient: negative reciprocal of −3 is ⅓.","y − (−2) = ⅓(x − 2), so y = ⅓x − ⅔ − 2."],
  answer:"**y = ⅓x − 8/3**",
  trap:"Using gradient −3 for L — perpendicular means flip and change sign: ⅓."},
 {q:"24",head:"Equating powers",marks:3,topic:"Indices",
  question:"7^(2x+1) = 49^(2−x). Find x.",
  steps:["Write 49 as 7²: RHS = 7^(2(2−x)) = 7^(4−2x).","Equate powers: 2x + 1 = 4 − 2x.","4x = 3."],
  answer:"x = **3/4**",
  trap:"Equating 2x + 1 = 2 − x without converting 49 to 7² first."},
 {q:"25",head:"Line meets curve",marks:5,topic:"Algebra",
  question:"The line y = 7 − 4x intersects the curve y = 4 + 3x − 2x² at two points. Find their coordinates.",
  steps:["Set them equal: 7 − 4x = 4 + 3x − 2x².","Rearrange: 2x² − 7x + 3 = 0. Factorise: (2x − 1)(x − 3) = 0.","x = 0.5 or x = 3. Substitute into the line y = 7 − 4x."],
  answer:"**(0.5, 5)** and **(3, −5)**",
  trap:"Giving only x-values — coordinates need the y-values too, from the line (easier than the curve)."}
 ]
};
};

SOLVED_LOADERS["0610"]=function(){
/* Solved data: Biology 0610 — own explanations from the official mark schemes. */
SOLVED_DATA["0610|2026|May/June|4|2"]={
 duration:"1 hour 15 minutes",totalMarks:80,
 strategy:[
  "80 marks in 75 minutes. Long 'explain' questions pay one mark per linked point — write short separate points, not paragraphs of waffle.",
  "Use the exact terms: osmosis, water potential, active transport, haploid, eutrophication. Vague words ('stuff moves') score nothing.",
  "Data questions: describe the trend, then quote figures with units to prove it.",
  "For 6-mark questions, plan six different points before writing. Repeating one idea in new words is still one mark.",
  "Diagrams: learn labelled structures (heart, reproductive system) — naming parts is easy marks."
 ],
 cards:[
 {q:"1(a)(i)",head:"Transpiration rate calculation",marks:1,topic:"Plant transport",
  question:"Bubble moved 135 mm in 300 s at wind speed 10 m/s. Calculate rate of transpiration.",
  steps:["Rate = distance ÷ time = 135 ÷ 300."],
  answer:"**0.45 mm/s**",
  trap:"Dividing 300 by 135 — rate is distance per second."},
 {q:"1(a)(ii)",head:"Wind speed and transpiration",marks:2,topic:"Plant transport",
  question:"Describe the effect of increasing wind speed on transpiration rate in the results (0.01 at 0 m/s rising to 0.45 at 10 m/s).",
  steps:["State trend, then shape: rise is not linear, steeper at higher speeds."],
  answer:"• As wind speed increases, **rate of transpiration increases** (positive correlation)\n• The increase is **not linear** — the rate rises much more steeply at higher wind speeds",
  trap:"Just 'it increases' earns one of two marks — describe the pattern too."},
 {q:"1(a)(iii)",head:"Why uptake is only an estimate",marks:1,topic:"Plant transport",
  question:"Suggest why transpiration rate is only an estimate of water uptake.",
  steps:["Not all absorbed water is transpired; some is used in the plant."],
  answer:"**Not all water taken up is lost by transpiration** — some is used in photosynthesis and to keep cells turgid.",
  trap:"The potometer measures uptake, which slightly overestimates loss."},
 {q:"1(a)(iv)",head:"Other transpiration factors",marks:2,topic:"Plant transport",
  question:"State two other environmental factors changing transpiration rate.",
  steps:["Temperature, humidity, light intensity."],
  answer:"• **Temperature**\n• **Humidity** (also light intensity)",
  trap:"Wind speed is already used — name different factors."},
 {q:"1(b)",head:"Transpiration pull explained",marks:4,topic:"Plant transport",
  question:"Explain how transpiration causes movement of water in the xylem.",
  steps:["Chain: evaporation from mesophyll → diffusion out of stomata → lower water potential in leaf → tension pulls cohesive water column up."],
  answer:"• Water **evaporates from mesophyll cell walls** into air spaces and **diffuses out through stomata**\n• This **lowers water potential in the leaf**, creating **tension (transpiration pull)**\n• Water molecules are **held together by cohesion**, forming a continuous column in the xylem\n• The column is **pulled up the xylem** from roots to leaves",
  trap:"Saying roots push water up — the pull comes from the leaves."},
 {q:"2(a)",head:"Sustainable resource defined",marks:2,topic:"Ecology",
  question:"Describe what is meant by a sustainable resource.",
  steps:["Two halves: replaced as fast as used; does not run out."],
  answer:"A resource that is **produced as rapidly as it is used**, so it **does not run out**.",
  trap:"'Renewable' alone is one mark — add the rate idea."},
 {q:"2(b)",head:"Sunlight and tilapia growth",marks:3,topic:"Ecology",
  question:"Tilapia feed on producers; ponds maximise sunlight. Suggest how this increases tilapia growth.",
  steps:["More light → more photosynthesis → more producers/food → more growth."],
  answer:"• Producers (algae/plants) **photosynthesise faster** in more sunlight\n• More light energy is converted to **chemical energy / glucose**, so there is **more producer biomass (food)**\n• Fish eat more, so they **produce new cells and grow faster**",
  trap:"Fish do not photosynthesise — link sunlight through the producers they eat."},
 {q:"2(c)(i)",head:"Mineral ion for protein",marks:1,topic:"Nutrition",
  question:"Name the mineral ion providing an element found in all proteins.",
  steps:["Proteins contain nitrogen; plants/fish get it from nitrate (or ammonium)."],
  answer:"**Nitrate** (ions)",
  trap:"Magnesium is for chlorophyll, not protein."},
 {q:"2(c)(ii)",head:"Why protein matters",marks:1,topic:"Nutrition",
  question:"State one reason proteins are important in the human diet.",
  steps:["Growth and repair of tissues; making enzymes/antibodies."],
  answer:"Needed for **growth and repair of tissues** (making new cells, enzymes and antibodies).",
  trap:"'For energy' — that is carbohydrate/lipid's main role."},
 {q:"2(c)(iii)",head:"Excess waste in pond",marks:1,topic:"Ecology",
  question:"Name the process if excessive waste organic material is added to the pond.",
  steps:["Excess nutrients → algal bloom → oxygen depletion."],
  answer:"**Eutrophication**",
  trap:"Algal bloom is one stage; the process name is eutrophication."},
 {q:"2(d)",head:"Net mesh size and conservation",marks:4,topic:"Conservation",
  question:"Explain how regulating net hole size conserves wild fish stocks.",
  steps:["Large holes let young fish escape; they grow, mature, reproduce; population maintained."],
  answer:"• Nets with **large holes** let **small/young fish escape**; only large fish are caught\n• Escaped fish **grow to adults and reach breeding age**\n• They **reproduce**, producing more young fish\n• This **maintains the population** of the species in the wild",
  trap:"Small holes catch everything including juveniles — holes must be large enough to release young fish."},
 {q:"2(e)",head:"Why species become endangered",marks:6,topic:"Conservation",
  question:"Explain the reasons why species become endangered.",
  steps:["Pick six distinct causes: habitat destruction, climate change, hunting/overharvesting, pollution, invasive species, disease — plus population/genetic consequences."],
  answer:"• **Habitat destruction** (deforestation, urbanisation, mining) removes food and shelter, increasing competition\n• **Climate change** alters environments faster than species can adapt\n• **Hunting and overharvesting** directly reduce population size\n• **Pollution** (pesticides, sewage, oil, plastics) kills organisms and damages habitats\n• **Introduced/invasive species** compete with or prey on native species, disrupting food webs\n• As population falls, **genetic variation decreases** and mates are harder to find, accelerating decline",
  trap:"Six versions of 'humans destroy habitat' — vary the causes and add consequences."},
 {q:"2(f)",head:"AI and IVF described",marks:5,topic:"Conservation",
  question:"Describe artificial insemination (AI) and in vitro fertilisation (IVF) in captive breeding.",
  steps:["AI: sperm collected, inserted into female at fertile time. IVF: eggs+sperm collected, fertilisation outside body, embryo implanted."],
  answer:"**AI:** semen/sperm is **collected** from a male and **inserted into the vagina/uterus** of a female **at the time of ovulation**; fertilisation happens inside the body.\n**IVF:** eggs and sperm are **collected** and **fertilisation occurs outside the body** in a dish/laboratory; the **embryo is then inserted into the uterus** (possibly of a surrogate). Sperm/eggs/embryos can be frozen or selected to improve genetic variation.",
  trap:"IVF fertilisation is outside the body; AI fertilisation is inside. That contrast is the key mark."},
 {q:"3(a)",head:"Male reproductive system table",marks:5,topic:"Reproduction",
  question:"Complete the table for labelled structures E, D, F, G, H in the male reproductive system diagram.",
  steps:["E sperm duct, D prostate gland, F scrotum, G urethra, H penis — with functions."],
  answer:"• **E — sperm duct:** transports sperm from testis to urethra\n• **D — prostate gland:** secretes nutrient-rich/alkaline fluid for sperm\n• **F — scrotum:** holds testes outside the body, keeping them cooler\n• **G — urethra:** tube for urine and semen to pass through\n• **H — penis:** delivers semen into the vagina; also for urination",
  trap:"Sperm duct carries sperm only; urethra carries urine and semen."},
 {q:"3(b)",head:"Importance of meiosis in testes",marks:4,topic:"Reproduction",
  question:"Meiosis occurs in the testes (structure J). Explain its importance.",
  steps:["Halves chromosome number, makes haploid sperm, variation, restores diploid at fertilisation."],
  answer:"• Produces **sperm (male gametes)** for sexual reproduction\n• **Halves chromosome number** (46 → 23), making haploid cells\n• At fertilisation, sperm and egg nuclei fuse so the **zygote is diploid** again, maintaining chromosome number each generation\n• Creates **genetic variation** between sperm/offspring; sperm carries X or Y, determining sex",
  trap:"Meiosis is reduction division — mitosis keeps chromosome number the same."},
 {q:"4(a)",head:"Elements in carbohydrates",marks:1,topic:"Biological molecules",
  question:"List elements found in all carbohydrates.",
  steps:["CHO — carbon, hydrogen, oxygen."],
  answer:"**Carbon, hydrogen and oxygen**",
  trap:"Nitrogen is in proteins, not carbohydrates."},
 {q:"4(b)(i)",head:"Urea and pepsin structures",marks:2,topic:"Digestion and homeostasis",
  question:"In the body diagram, which letter produces urea, which produces pepsin?",
  steps:["Urea made in liver (Q); pepsin made in stomach (L)."],
  answer:"Urea: **Q (liver)**. Pepsin: **L (stomach)**.",
  trap:"Kidneys excrete urea; liver produces it."},
 {q:"4(b)(ii)",head:"Glucagon action",marks:3,topic:"Homeostasis",
  question:"Structure M (pancreas) releases a hormone increasing blood glucose. Name it and explain how it works.",
  steps:["Glucagon acts on liver: glycogen → glucose."],
  answer:"**Glucagon**. It stimulates **breakdown of glycogen to glucose in liver cells**, releasing glucose into the blood (and prevents glucose uptake by liver).",
  trap:"Insulin lowers blood glucose; glucagon raises it. Do not swap glucagon/glycogen."},
 {q:"4(b)(iii)",head:"Other glucose-raising hormone",marks:1,topic:"Homeostasis",
  question:"Name one other hormone increasing blood glucose concentration.",
  steps:["Adrenaline prepares body for action, releasing glucose."],
  answer:"**Adrenaline**",
  trap:"Insulin is the lowering hormone."},
 {q:"4(c)",head:"Blood glucose graph compared",marks:3,topic:"Homeostasis",
  question:"Describe differences in blood glucose after a meal between person without diabetes and with diabetes.",
  steps:["Compare level, rise, and return time, with data."],
  answer:"• Without diabetes, blood glucose is **always lower** and rises by a **smaller amount**\n• It **returns to the starting concentration faster** (about 2.5 hours, versus 5–6 hours with diabetes)\n• With diabetes it peaks much higher (around 200+ mg per 100 cm³) and stays high far longer",
  trap:"Describe both curves comparatively — 'it goes up then down' earns little."},
 {q:"4(d)",head:"Type 1 diabetes treatment",marks:3,topic:"Homeostasis",
  question:"Outline treatment for type 1 diabetes.",
  steps:["Insulin replacement + monitoring + diet/activity matching."],
  answer:"• **Insulin injections** (or pump/patch) to replace missing insulin\n• **Regular monitoring** of blood glucose\n• **Counting carbohydrate intake** and matching food/activity to insulin dose; healthy weight and exercise",
  trap:"Type 1 needs insulin — diet alone cannot treat it (that is type 2 management)."},
 {q:"5(a)",head:"Onion cells in salt solutions",marks:6,topic:"Osmosis",
  question:"Onion cells in solution A (dilute) appear turgid with large pale vacuole; in solution B (concentrated) cytoplasm shrinks from wall, darker. Explain.",
  steps:["Osmosis across partially permeable membrane, down water potential gradient; A hypotonic, B hypertonic."],
  answer:"• **Osmosis**: water moves across the **partially permeable membrane** down a water potential gradient\n• **Solution A** has higher water potential (lower salt concentration) than cells, so **water moves into cells**\n• Vacuole/cytoplasm volume increases, contents push on cell wall — cells are **turgid**, sap looks paler; wall prevents bursting\n• **Solution B** has lower water potential (higher salt concentration), so **water moves out of cells**\n• Vacuole shrinks, **membrane pulls away from wall** (plasmolysis), sap more concentrated and darker, turgor pressure falls",
  trap:"Salt does not move in/out significantly — water moves. Say water potential, not 'water concentration'."},
 {q:"5(b)(i)",head:"Roles of mitosis in a root",marks:3,topic:"Cell division",
  question:"Describe roles of mitosis in a root.",
  steps:["New cells for growth, replacement, repair."],
  answer:"• Produces **new cells** for **growth** (root lengthening)\n• **Replaces** worn-out cells\n• **Repairs** damaged tissues",
  trap:"Mitosis makes identical cells; meiosis is for gametes."},
 {q:"5(b)(ii)",head:"Stem cells in roots",marks:1,topic:"Cell division",
  question:"Suggest the role of stem cells in a root.",
  steps:["Undifferentiated cells that can specialise."],
  answer:"Produce **undifferentiated cells that can specialise** into root cells (root hair, xylem, phloem, cortex).",
  trap:"Stem cells themselves are unspecialised — their daughters specialise."},
 {q:"5(b)(iii)",head:"Magnesium-containing substance",marks:1,topic:"Plant nutrition",
  question:"Name the substance containing magnesium ions in a palisade mesophyll cell.",
  steps:["Mg is central ion in chlorophyll."],
  answer:"**Chlorophyll**",
  trap:"Chloroplast is the organelle; chlorophyll is the substance."},
 {q:"5(b)(iv)",head:"Mineral ion absorption",marks:3,topic:"Plant transport",
  question:"Explain how mineral ions are absorbed by roots.",
  steps:["Active transport into root hair cells, against gradient, using energy and carrier proteins."],
  answer:"• By **active transport** into **root hair cells**, across the cell membrane\n• Ions move **against the concentration gradient** (low in soil to high in cell)\n• This needs **energy from respiration (ATP)** and **carrier proteins** in the membrane",
  trap:"Diffusion alone cannot absorb ions against a gradient — active transport is required."},
 {q:"6(a)(i)",head:"Heart structures Q, R, S",marks:3,topic:"Circulation",
  question:"Name heart structures Q, R, S in the heart-lung machine diagram.",
  steps:["Q atrioventricular valve, R semilunar valve, S left ventricle."],
  answer:"Q: **atrioventricular valve**. R: **semilunar valve**. S: **left ventricle**.",
  trap:"AV valves are between atria and ventricles; semilunar at artery exits."},
 {q:"6(a)(ii)",head:"Separating oxygenated blood",marks:1,topic:"Circulation",
  question:"Letter of structure separating oxygenated and deoxygenated blood?",
  steps:["The septum (T) divides left and right sides."],
  answer:"**T (septum)**",
  trap:"Valves prevent backflow; septum separates the two sides."},
 {q:"6(a)(iii)",head:"Drainage tube vessel",marks:1,topic:"Circulation",
  question:"Blood vessel drainage tubes U connect to?",
  steps:["Deoxygenated blood drained from vena cava."],
  answer:"**Vena cava**",
  trap:"Aorta carries blood away to body; vena cava returns it."},
 {q:"6(a)(iv)",head:"Oxygenator replaces which organ",marks:1,topic:"Circulation",
  question:"Organ the oxygenator replaces?",
  steps:["It oxygenates blood like lungs."],
  answer:"**Lungs**",
  trap:"Pump replaces heart; oxygenator replaces lungs."},
 {q:"6(b)",head:"Arteries supplying heart muscle",marks:1,topic:"Circulation",
  question:"Name arteries supplying heart muscle with oxygen.",
  steps:["Coronary arteries branch from aorta over heart surface."],
  answer:"**Coronary arteries**",
  trap:"Pulmonary artery goes to lungs, not heart muscle."},
 {q:"6(c)",head:"Double circulation sentences",marks:4,topic:"Circulation",
  question:"Complete: blood passes through heart … per circuit; called … circulation; blood transported at … pressure, supplying oxygen for ….",
  steps:["Twice, double, high, respiration."],
  answer:"Blood passes through the heart **twice** in one complete circuit. This is **double** circulation. Blood is transported at **high** pressure, increasing efficiency of supplying oxygen to cells for **(aerobic) respiration**.",
  trap:"Double circulation = two circuits (lungs and body), heart visited twice."}
 ]
};
SOLVED_DATA["0610|2026|May/June|2|2"]={
 duration:"45 minutes",totalMarks:40,
 strategy:[
  "40 questions in 45 minutes. Definitions and labelled diagrams are instant marks — do those first.",
  "Graph questions: read axes and units before options; calculate, don't estimate from memory.",
  "Eliminate options containing a wrong term (phloem for water, insulin for raising glucose) — one wrong word kills the option.",
  "Process questions (osmosis, eutrophication, immunity): recall the chain in order, then match.",
  "Never blank — guess after eliminating."
 ],
 cards:[
 {q:"1",head:"Characteristics of living organisms",marks:1,topic:"Characteristics",
  question:"Man stands, walks, opens door. Which characteristics demonstrated?",
  steps:["Movement needs respiration; sensing door/handle is sensitivity; excretion happens continuously. No growth/nutrition/reproduction shown."],
  answer:"**A — excretion, respiration and sensitivity**",
  trap:"Movement itself is not listed — pick the processes behind it."},
 {q:"2",head:"Arthropod leg pairs from chart",marks:1,topic:"Classification",
  question:"Bar chart of arachnids, crustaceans, insects, myriapods in 1 m². How many have more than three pairs of jointed legs?",
  steps:["Insects have exactly 3 pairs — exclude them. Add arachnids (4 pairs), crustaceans and myriapods (many pairs) from chart."],
  answer:"**A — 27**",
  trap:"Including insects — three pairs is not more than three."},
 {q:"3",head:"Site of aerobic respiration",marks:1,topic:"Cells",
  question:"Where does aerobic respiration occur?",
  steps:["Mitochondria release energy aerobically."],
  answer:"**B — mitochondrion**",
  trap:"Anaerobic respiration occurs in cytoplasm."},
 {q:"4",head:"Magnification calculation",marks:1,topic:"Microscopy",
  question:"Leaf thickness measured 6 mm at ×40 magnification. Actual thickness in μm?",
  steps:["Actual = image ÷ magnification = 6 mm ÷ 40 = 0.15 mm = 150 μm."],
  answer:"**D — 150 μm**",
  trap:"Convert mm to μm (×1000) after dividing."},
 {q:"5",head:"Potato cylinder osmosis graph",marks:1,topic:"Osmosis",
  question:"Initial length 4 cm; ratio final/initial at 0.1 mol/dm³ is 1.2. Final length?",
  steps:["Final = ratio × initial = 1.2 × 4."],
  answer:"**B — 4.8 cm**",
  trap:"Ratio above 1 means cylinder gained water and lengthened."},
 {q:"6",head:"DNA base pairing",marks:1,topic:"DNA",
  question:"Which two bases pair between DNA strands?",
  steps:["A pairs T, G pairs C."],
  answer:"**D — T and A**",
  trap:"A–C and G–T are mismatches."},
 {q:"7",head:"Enzyme optimum temperature",marks:1,topic:"Enzymes",
  question:"Correct statement about enzyme action?",
  steps:["At optimum, effective collisions most frequent; above it enzyme denatures."],
  answer:"**D — frequency of effective collisions greatest at optimum temperature**",
  trap:"Maltase acts on maltose, not starch; pepsin works in acid."},
 {q:"8",head:"Amylase rates order",marks:1,topic:"Enzymes",
  question:"Graph of reducing sugar vs time for amylases P, Q, R; S rate 0.75 g/s. Order fastest to slowest?",
  steps:["Steeper gradient = faster. P steepest, then S at 0.75 g/s, then Q, then R."],
  answer:"**B — P → S → Q → R**",
  trap:"Final mass is same; compare gradients, not endpoints."},
 {q:"9",head:"CO₂ pathway into leaf",marks:1,topic:"Photosynthesis",
  question:"Pathway of a substance required for photosynthesis?",
  steps:["CO₂ enters through stomata, diffuses through spongy mesophyll air spaces to chloroplasts."],
  answer:"**B — CO₂ through stomata into spongy mesophyll air spaces, then chloroplasts**",
  trap:"Water travels in xylem, not phloem; cuticle is waterproof."},
 {q:"10",head:"Leaf layer X",marks:1,topic:"Leaf structure",
  question:"Layer X in leaf diagram (below palisade, loose cells with air spaces)?",
  steps:["Loose packing with air spaces for gas diffusion = spongy mesophyll."],
  answer:"**C — spongy mesophyll**",
  trap:"Palisade cells are tightly packed columns near top surface."},
 {q:"11",head:"Fatty acids in villus",marks:1,topic:"Digestion",
  question:"Villus diagram with flow arrows. Where is fatty acid concentration highest?",
  steps:["Fatty acids/glycerol enter lacteal (lymph vessel) in centre of villus."],
  answer:"**C — arrow leaving via the lacteal**",
  trap:"Glucose/amino acids go to blood capillaries; fats go to lacteal."},
 {q:"12",head:"Xylem and phloem in root",marks:1,topic:"Plant transport",
  question:"Correct location of xylem and phloem in root?",
  steps:["Root: xylem forms central cross/star, phloem between its arms."],
  answer:"**C — xylem in centre, phloem between xylem arms**",
  trap:"Stem arrangement (vascular bundles around edge) differs from root."},
 {q:"13",head:"Why transpiration occurs",marks:1,topic:"Plant transport",
  question:"Which statement explains why transpiration occurs?",
  steps:["Stomata open for CO₂ entry; water vapour inevitably diffuses out."],
  answer:"**A — CO₂ enters only when stomata open, so water vapour diffuses out**",
  trap:"Transpiration is a consequence of gas exchange, not excretion."},
 {q:"14",head:"Translocation diagram",marks:1,topic:"Plant transport",
  question:"Correctly labelled translocation diagram?",
  steps:["Sucrose (not glucose) moves in phloem from source (leaf) to sink (growing/storage parts)."],
  answer:"**C — sucrose, source to sink in phloem**",
  trap:"Translocated sugar is sucrose; direction source → sink."},
 {q:"15",head:"Double circulation defined",marks:1,topic:"Circulation",
  question:"What is a double circulation?",
  steps:["Blood passes through heart twice per complete circuit (lungs + body)."],
  answer:"**C — blood flows through heart twice for each circulation**",
  trap:"One heart, two circuits."},
 {q:"16",head:"Pulmonary vein",marks:1,topic:"Circulation",
  question:"What does pulmonary vein carry and which direction?",
  steps:["Veins return to heart; pulmonary vein brings oxygenated blood from lungs."],
  answer:"**D — oxygenated blood to the heart**",
  trap:"Pulmonary vessels are the exception: vein oxygenated, artery deoxygenated."},
 {q:"17",head:"Passive immunity",marks:1,topic:"Immunity",
  question:"What describes passive immunity?",
  steps:["Antibodies received ready-made from another individual (mother, injection)."],
  answer:"**A — defence by antibodies acquired from another individual**",
  trap:"Making your own antibodies after infection/vaccination is active immunity."},
 {q:"18",head:"Cholera toxin site",marks:1,topic:"Disease",
  question:"Cholera toxin causes chloride secretion into which region of alimentary canal?",
  steps:["Cholera acts in small intestine, water follows chloride causing diarrhoea."],
  answer:"**B — small intestine**",
  trap:"Not stomach or large intestine — secretion is in small intestine."},
 {q:"19",head:"Intercostal muscles graph",marks:1,topic:"Gas exchange",
  question:"Thorax volume graph P–Q–R–S–T. When do internal/external intercostals contract?",
  steps:["External contract to inspire (volume up, Q→R); internal contract to expire forcefully (volume down, R→S)."],
  answer:"**C — internal R to S; external Q to R**",
  trap:"External = inspiration, internal = expiration."},
 {q:"20",head:"Both respirations",marks:1,topic:"Respiration",
  question:"Correct for both aerobic and anaerobic respiration?",
  steps:["Both break down glucose; only aerobic uses oxygen."],
  answer:"**A — both break down C₆H₁₂O₆**",
  trap:"Oxygen debt follows anaerobic respiration in muscles only."},
 {q:"21",head:"Glomerulus function",marks:1,topic:"Excretion",
  question:"Function of a glomerulus?",
  steps:["High-pressure filtration of blood into Bowman's capsule."],
  answer:"**B — filtering the blood**",
  trap:"Urea formed in liver; glucose reabsorbed in tubule."},
 {q:"22",head:"Neurotransmitter receptors",marks:1,topic:"Nervous system",
  question:"Motor neurone diagram: where do neurotransmitters bind receptor proteins?",
  steps:["At synapse, on membrane of next neurone/muscle cell across synaptic gap."],
  answer:"**B — postsynaptic membrane at the synapse**",
  trap:"Neurotransmitter released from presynaptic knob, binds opposite side."},
 {q:"23",head:"Glucagon highest time",marks:1,topic:"Homeostasis",
  question:"Blood glucose graph over a day. When is glucagon highest?",
  steps:["Glucagon rises when glucose lowest, mid-afternoon dip 14:00–15:30."],
  answer:"**C — 14:00−15:30**",
  trap:"Insulin peaks after meals when glucose high; glucagon opposite."},
 {q:"24",head:"Seedling on rotating disc",marks:1,topic:"Plant responses",
  question:"Seed pinned to constantly rotating disc; shoot appearance after 7 days?",
  steps:["Rotation cancels gravity stimulus direction; shoot grows straight out from seed without bending up."],
  answer:"**C — shoot grows straight, not bending upwards**",
  trap:"Clinostat removes directional gravity effect."},
 {q:"25",head:"Antibiotics treat…",marks:1,topic:"Disease",
  question:"Which infections can antibiotics treat?",
  steps:["Antibiotics kill bacteria, not viruses."],
  answer:"**C — bacteria only**",
  trap:"Viruses live inside cells; antibiotics ineffective."},
 {q:"26",head:"Pollination transfer",marks:1,topic:"Reproduction",
  question:"Correct description of pollen transfer in pollination?",
  steps:["Anther (male) to stigma (female)."],
  answer:"**C — anther to stigma**",
  trap:"Filament supports anther; ovary contains ovules."},
 {q:"27",head:"Human reproduction statement",marks:1,topic:"Reproduction",
  question:"Correct statement for reproduction in humans?",
  steps:["Fertilisation = fusion of gamete nuclei; embryo implants, sperm deposited in vagina."],
  answer:"**C — fertilisation is fusion of two gametes**",
  trap:"Zygote divides; embryo/blastocyst implants in uterus lining."},
 {q:"28",head:"Placental exchange directions",marks:1,topic:"Reproduction",
  question:"Net gas exchange mother–fetus: CO₂ direction, O₂ direction, site?",
  steps:["Oxygen mother→fetus, CO₂ fetus→mother, across placenta."],
  answer:"**A — CO₂ fetus to mother, O₂ mother to fetus, placenta**",
  trap:"Exchange at placenta, not umbilical cord."},
 {q:"29",head:"Genetic code and protein",marks:1,topic:"Genetics",
  question:"Control of protein production: what forms genetic code, what DNA codes for?",
  steps:["Base sequence is code; it specifies amino acid sequence."],
  answer:"**C — sequence of bases; sequence of amino acids**",
  trap:"DNA codes amino acid order, protein folds from that."},
 {q:"30",head:"Haploid chromosome number",marks:1,topic:"Genetics",
  question:"Diploid cell diagram shows 8 chromosomes. Haploid cell nucleus contains?",
  steps:["Haploid = half diploid."],
  answer:"**C — 4**",
  trap:"Count pairs in diagram, halve total."},
 {q:"31",head:"Polydactyly probability",marks:1,topic:"Genetics",
  question:"Dominant polydactyly pedigree; probability cat X has condition?",
  steps:["Affected parent heterozygous × unaffected gives 50% affected offspring."],
  answer:"**C — 0.50**",
  trap:"Dominant condition appears every generation; heterozygous cross = 1 in 2."},
 {q:"32",head:"Selective breeding wheat",marks:1,topic:"Selection",
  question:"Farmer wants short, strong-stemmed wheat. Type G varies height, thin stems; H varies stem thickness, similar height. Choose parents?",
  steps:["Pick shortest G plant (2) and thickest-stemmed H plant (3), cross them."],
  answer:"**C — type G plant 2 and type H plant 3**",
  trap:"Select extreme desired trait from each type."},
 {q:"33",head:"Denitrifying bacteria",marks:1,topic:"Nitrogen cycle",
  question:"Nitrogen cycle diagram: change caused by denitrifying bacteria?",
  steps:["Denitrifiers convert nitrate in soil to nitrogen gas in air."],
  answer:"**D — nitrate → nitrogen gas**",
  trap:"Nitrogen-fixing bacteria do opposite: N₂ → ammonium/nitrate."},
 {q:"34",head:"Population growth phases affected",marks:1,topic:"Ecology",
  question:"Growth curve phases affected by predation, disease, lack of food?",
  steps:["Limiting factors bite in stationary and death phases."],
  answer:"**D — stationary and death**",
  trap:"Exponential phase has abundant resources, few limits."},
 {q:"35",head:"Herbicides purpose",marks:1,topic:"Crop production",
  question:"Why are herbicides used in crop production?",
  steps:["Kill weeds, reducing competition, increasing yield."],
  answer:"**A — increase yields by reducing competition from weeds**",
  trap:"Herbicides kill plants (weeds); insecticides kill insects."},
 {q:"36",head:"Biodiversity defined",marks:1,topic:"Ecology",
  question:"What describes biodiversity?",
  steps:["Number of different species in an area."],
  answer:"**D — number of different species that live in an area**",
  trap:"Community/ecosystem/population definitions are distractors."},
 {q:"37",head:"Eutrophication order",marks:1,topic:"Ecology",
  question:"Order: 1 decreased aerobic respiration by fish, 2 decomposition of plant protein to ammonium, 3 nitrate conversion to amino acids in plants.",
  steps:["Nitrate feeds algal growth (3), plants die/decompose releasing ammonium and using oxygen (2), fish respire less/die (1)."],
  answer:"**D — 3 → 2 → 1**",
  trap:"Algal growth comes before decomposition and oxygen loss."},
 {q:"38",head:"Artificial insemination site",marks:1,topic:"Reproduction",
  question:"Sperm inserted into female reproductive system: type and site?",
  steps:["AI inserts sperm into uterus/vagina; IVF fertilises outside body."],
  answer:"**B — artificial insemination, uterus**",
  trap:"IVF inserts embryo into uterus, not sperm."},
 {q:"39",head:"Biological washing powder enzyme",marks:1,topic:"Biotechnology",
  question:"Enzyme used in biological washing powder?",
  steps:["Protease digests protein stains (blood, egg)."],
  answer:"**D — protease**",
  trap:"Pectinase is for fruit juice; DNA ligase for genetic engineering."},
 {q:"40",head:"Human genes into organisms",marks:1,topic:"Biotechnology",
  question:"Example of human genes inserted into other organisms?",
  steps:["Human insulin gene into bacteria to produce insulin protein."],
  answer:"**A — into bacteria to produce proteins**",
  trap:"Herbicide/pest resistance genes in plants are not human genes."}
 ]
};
};

SOLVED_LOADERS["0620"]=function(){
/* Solved data: Chemistry 0620 — own explanations from the official mark schemes. */
SOLVED_DATA["0620|2026|May/June|4|2"]={
 duration:"1 hour 15 minutes",totalMarks:80,
 strategy:[
  "80 marks in 75 minutes. One-mark recall questions (symbols, names, colours) are free marks — answer them in seconds and bank time for explanations.",
  "Symbols and formulas must be exact: Na not NA, Br not BR, charges in the right place. Careless symbols lose easy marks.",
  "For bonding and structure, always name the particles and the attraction between them — 'strong bonds' alone scores nothing.",
  "Equations: balance them, include state symbols when asked, and cancel spectator ions in ionic equations.",
  "Organic names need locants: propan-1-ol is not propan-2-ol, and 'propanol' alone is rejected."
 ],
 cards:[
 {q:"1(a)(i)",head:"11 protons",marks:1,topic:"Periodic table",
  question:"Group I or VII element whose atoms have 11 protons — give the symbol.",
  steps:["Proton number 11 = sodium, Group I."],
  answer:"**Na**",
  trap:"Writing NA or Na⁺ — symbol only, correct capitalisation."},
 {q:"1(a)(ii)",head:"35 electrons",marks:1,topic:"Periodic table",
  question:"Group I or VII element whose atoms have 35 electrons — give the symbol.",
  steps:["Neutral atom: electrons = protons = 35 = bromine, Group VII."],
  answer:"**Br**",
  trap:"Br₂ or Br⁻ — the question asks for the element symbol."},
 {q:"1(a)(iii)",head:"Molecules with Mr 254",marks:1,topic:"Periodic table",
  question:"Group I or VII element whose molecules have Mr = 254 — give the symbol.",
  steps:["Group VII molecules are diatomic: 254 ÷ 2 = 127 = iodine."],
  answer:"**I** (I₂, Mr = 254)",
  trap:"Forgetting halogen molecules contain two atoms."},
 {q:"1(b)(i)",head:"Detecting unsaturation",marks:1,topic:"Organic chemistry",
  question:"Which Group I or VII element detects unsaturated hydrocarbons?",
  steps:["Bromine water decolourises with C=C bonds."],
  answer:"**Br** (bromine)",
  trap:"Br⁻ — bromide ions do not decolourise; bromine molecules do."},
 {q:"1(b)(ii)",head:"Lilac flame test",marks:1,topic:"Chemical tests",
  question:"Which element gives a lilac flame test?",
  steps:["Flame colours: Li red, Na yellow, K lilac."],
  answer:"**K** (potassium)",
  trap:"Sodium's yellow flame masks lilac — but the lilac itself is potassium."},
 {q:"1(b)(iii)",head:"Displacing bromide ions",marks:1,topic:"Halogen reactivity",
  question:"Which element can displace aqueous bromide ions?",
  steps:["More reactive halogen displaces less reactive: chlorine (or fluorine) is above bromine in Group VII."],
  answer:"**Cl** (chlorine)",
  trap:"Iodine is below bromine, so it cannot displace bromide."},
 {q:"2(a)(i)",head:"Strong bonding table",marks:7,topic:"Bonding",
  question:"Complete the table for sodium chloride, bromine, magnesium and silicon(IV) oxide: type of strong bonding, symbols of particles attracted, type of particles attracted.",
  steps:["Ionic: oppositely charged ions. Covalent: atoms sharing electrons. Metallic: positive ions in a sea of electrons."],
  answer:"• Sodium chloride: **ionic**; **Na⁺ and Cl⁻**; **ions**\n• Bromine: **covalent**; **Br and Br**; **atoms**\n• Magnesium: **metallic**; **Mg²⁺ and e⁻**; **ions and electrons**\n• Silicon(IV) oxide: **covalent**; **Si and O**; **atoms**",
  trap:"Calling bromine's bonding weak intermolecular forces — the strong bonding inside Br₂ is covalent; weak forces are between molecules."},
 {q:"2(a)(ii)",head:"Weak attractions in bromine",marks:1,topic:"Bonding",
  question:"Name the weak attractions overcome when bromine boils.",
  steps:["Boiling separates molecules, not atoms."],
  answer:"**Intermolecular forces** (between Br₂ molecules).",
  trap:"Covalent bonds are not broken on boiling — molecules stay intact."},
 {q:"2(b)(i)",head:"Sodium chloride lattice",marks:2,topic:"Bonding",
  question:"Describe the arrangement of ions in sodium chloride.",
  steps:["Two key words: regular and alternating, plus positive and negative ions."],
  answer:"A **regular arrangement of alternating positive and negative ions** (Na⁺ and Cl⁻).",
  trap:"Just 'a lattice' — the question gives you that word; describe the pattern."},
 {q:"2(b)(ii)",head:"Giant covalent substance",marks:1,topic:"Bonding",
  question:"Name a substance with a giant covalent lattice and similar properties to silicon(IV) oxide.",
  steps:["Diamond is carbon's giant covalent lattice."],
  answer:"**Diamond**",
  trap:"Graphite — giant covalent but layered, soft and conducts; properties differ."},
 {q:"3(a)",head:"Zinc carbonate + sulfuric acid",marks:1,topic:"Salts",
  question:"Complete: ZnCO₃ + H₂SO₄ → ZnSO₄ + … + …",
  steps:["Carbonate + acid → salt + water + carbon dioxide."],
  answer:"ZnCO₃ + H₂SO₄ → ZnSO₄ + **H₂O + CO₂**",
  trap:"Hydrogen is produced with metals, not carbonates."},
 {q:"3(b)",head:"Another zinc compound for the salt",marks:1,topic:"Salts",
  question:"Name one other zinc compound reacting with dilute sulfuric acid to give zinc sulfate.",
  steps:["Zinc oxide or hydroxide (insoluble bases) also work with excess-solid method."],
  answer:"**Zinc oxide** (or zinc hydroxide).",
  trap:"Zinc metal is rejected here — the method needs an insoluble compound used in excess."},
 {q:"3(c)",head:"Reaction complete observation",marks:1,topic:"Salts",
  question:"Besides excess solid remaining, state one observation showing the reaction is complete.",
  steps:["Carbonate + acid effervesces; when acid is used up, fizzing stops."],
  answer:"**No more effervescence** (bubbling stops).",
  trap:"'Effervescence' alone is the opposite — it is the stopping that matters."},
 {q:"3(d)(i)",head:"Maximum concentration term",marks:1,topic:"Solutions",
  question:"Term for a solution containing the maximum concentration of solute?",
  steps:["No more solute can dissolve at that temperature."],
  answer:"**Saturated** (solution).",
  trap:"'Concentrated' is vague — saturated is the exact term."},
 {q:"3(d)(ii)",head:"Volume when crystals appear",marks:1,topic:"Solutions",
  question:"200 cm³ of solution A contains 30 g ZnSO₄. Saturation is 60 g per 100 cm³. Water evaporates — volume when crystals first appear?",
  steps:["30 g saturates when 30 g is in 50 cm³ (since 60 g saturates 100 cm³)."],
  answer:"**50 cm³**",
  trap:"Crystals appear at saturation point, not when all water is gone."},
 {q:"3(d)(iii)",head:"Evaporating to 20 cm³",marks:1,topic:"Solutions",
  question:"Solution A evaporated until 20 cm³ remains. Mass of ZnSO₄ formed as crystals / remaining dissolved?",
  steps:["20 cm³ of saturated solution holds 60 × 20/100 = 12 g dissolved.","Started with 30 g, so 30 − 12 = 18 g has crystallised."],
  answer:"**12 g stays dissolved; 18 g crystallises out**.",
  trap:"Assuming all 30 g crystallises — saturated solution still holds solute."},
 {q:"3(e)(i)",head:"Choosing reagents for lead(II) sulfate",marks:2,topic:"Salts",
  question:"Name a lead(II) salt and a sulfate salt that form insoluble lead(II) sulfate.",
  steps:["Both starting salts must be soluble: lead(II) nitrate and sodium sulfate."],
  answer:"Lead(II) salt: **lead(II) nitrate**. Sulfate salt: **sodium sulfate**.",
  trap:"Sulfuric acid is rejected — use a soluble sulfate salt, not the acid."},
 {q:"3(e)(ii)",head:"Technique name",marks:1,topic:"Salts",
  question:"Name this technique of insoluble salt preparation.",
  steps:["Mixing two solutions to form an insoluble solid."],
  answer:"**Precipitation**",
  trap:"Filtration is only the separation step afterwards."},
 {q:"3(e)(iii)",head:"Obtaining pure lead(II) sulfate",marks:3,topic:"Salts",
  question:"Describe how pure lead(II) sulfate is obtained from the reaction mixture.",
  steps:["Filter, wash, dry — in that order."],
  answer:"• **Filter** the mixture to collect the lead(II) sulfate residue\n• **Wash the residue with water** to remove soluble impurities\n• **Dry** it between filter papers or in a warm place",
  trap:"Evaporating/crystallising — that is for soluble salts. Insoluble salts are filtered."},
 {q:"3(e)(iv)",head:"Ionic equation with state symbols",marks:2,topic:"Salts",
  question:"Write the ionic equation for lead(II) sulfate precipitation, with state symbols.",
  steps:["Only the ions forming the precipitate appear; spectator ions are cancelled."],
  answer:"**Pb²⁺(aq) + SO₄²⁻(aq) → PbSO₄(s)**",
  trap:"Including nitrate/sodium spectators, or charges on PbSO₄(s)."},
 {q:"3(e)(v)",head:"Another insoluble sulfate",marks:1,topic:"Salts",
  question:"Name another insoluble sulfate prepared by precipitation.",
  steps:["Barium sulfate is the classic example (also calcium, silver)."],
  answer:"**Barium sulfate**",
  trap:"Most sulfates are soluble — barium, lead and calcium are the insoluble exceptions."},
 {q:"4(a)",head:"Transition metals vs Group I",marks:2,topic:"Transition elements",
  question:"State two physical properties of transition elements different from Group I metals.",
  steps:["Transition metals: high melting points, high densities, hard and strong."],
  answer:"• **Higher melting points**\n• **Higher densities** (also harder/stronger)",
  trap:"Coloured compounds and catalysis are chemical properties — the question asks physical."},
 {q:"4(b)",head:"Formulas from oxidation numbers",marks:2,topic:"Transition elements",
  question:"Write formulas: copper(I) oxide; nickel(II) nitrate.",
  steps:["Balance charges: 2 Cu⁺ with O²⁻; Ni²⁺ with two NO₃⁻."],
  answer:"Copper(I) oxide: **Cu₂O**. Nickel(II) nitrate: **Ni(NO₃)₂**.",
  trap:"CuO is copper(II) oxide — the (I) changes the formula."},
 {q:"4(c)(i)",head:"Why chromate equilibrium is not redox",marks:1,topic:"Equilibria",
  question:"2H⁺ + 2CrO₄²⁻ ⇌ Cr₂O₇²⁻ + H₂O. Explain why this is not a redox reaction.",
  steps:["Chromium is +6 on both sides."],
  answer:"There is **no change in oxidation number** (Cr stays +6).",
  trap:"Colour change does not mean redox — check oxidation numbers."},
 {q:"4(c)(ii)",head:"Describing equilibrium",marks:2,topic:"Equilibria",
  question:"Describe the equilibrium in terms of rates and concentrations.",
  steps:["Dynamic equilibrium definition, two halves."],
  answer:"• Rate of forward reaction **equals** rate of reverse reaction\n• Concentrations of reactants and products **stay constant** (no longer changing)",
  trap:"Concentrations are constant, not equal to each other."},
 {q:"4(c)(iii)",head:"Pressure and this equilibrium",marks:1,topic:"Equilibria",
  question:"Explain why increasing pressure has no effect on the position of equilibrium.",
  steps:["Pressure only shifts equilibria involving gases."],
  answer:"There are **no gases** in the equilibrium (all aqueous/liquid), so pressure has no effect.",
  trap:"Counting moles on each side — that rule applies to gas moles only."},
 {q:"4(c)(iv)",head:"Adding alkali shifts equilibrium left",marks:2,topic:"Equilibria",
  question:"Explain why adding an alkali moves the equilibrium to the left.",
  steps:["Alkali neutralises H⁺, removing a reactant; equilibrium shifts to replace it."],
  answer:"• **OH⁻ ions from the alkali react with H⁺(aq)**, neutralising them\n• The **concentration of H⁺ falls**, so equilibrium shifts left to replace the H⁺ removed",
  trap:"Just saying 'Le Chatelier' without naming H⁺ removal earns nothing."},
 {q:"4(d)(i)",head:"Copper + zinc alloy",marks:1,topic:"Alloys",
  question:"Name the alloy of copper with zinc.",
  steps:["Cu + Zn = brass. Cu + Sn = bronze."],
  answer:"**Brass**",
  trap:"Bronze is copper + tin."},
 {q:"4(d)(ii)",head:"Steel with chromium and nickel",marks:2,topic:"Alloys",
  question:"Chromium and nickel with iron and a non-metal make a type of steel. Name the steel and the non-metal.",
  steps:["Rust-resistant steel; steel always contains carbon."],
  answer:"**Stainless steel**; non-metal is **carbon**.",
  trap:"Graphite is a form of carbon, but the element name needed is carbon."},
 {q:"5(a)(i)",head:"Haber process raw materials",marks:2,topic:"Haber process",
  question:"State one source of hydrogen and one source of nitrogen for ammonia manufacture.",
  steps:["Hydrogen from methane/natural gas; nitrogen from air."],
  answer:"Hydrogen: **methane (natural gas)**. Nitrogen: **air**.",
  trap:"Hydrogen from electrolysis of water is acceptable but methane is the industrial source."},
 {q:"5(a)(ii)",head:"Haber equation",marks:2,topic:"Haber process",
  question:"Write the symbol equation for the Haber process.",
  steps:["Balance N and H; include reversible arrow."],
  answer:"**N₂ + 3H₂ ⇌ 2NH₃**",
  trap:"Missing reversible arrow or unbalanced H₂."},
 {q:"5(a)(iii)",head:"Haber pressure",marks:1,topic:"Haber process",
  question:"State the typical pressure used, in kPa.",
  steps:["200 atmospheres ≈ 20 000 kPa."],
  answer:"**20 000 kPa**",
  trap:"200 kPa is far too low — it is 200 atm."},
 {q:"5(b)(i)",head:"Ammonia test for Cr³⁺",marks:2,topic:"Chemical tests",
  question:"Colour and name of precipitate when NH₃(aq) is added to Cr³⁺(aq).",
  steps:["Chromium(III) hydroxide is green."],
  answer:"**Green** precipitate of **chromium(III) hydroxide**.",
  trap:"Blue is copper(II); red-brown is iron(III)."},
 {q:"5(b)(ii)",head:"Zinc hydroxide solubility puzzle",marks:2,topic:"Chemical tests",
  question:"Few drops NH₃(aq) into Zn²⁺(aq): white precipitate. Few drops Zn²⁺(aq) into NH₃(aq): no precipitate. Explain.",
  steps:["First case ammonia is not in excess, so Zn(OH)₂ precipitates.","Second case ammonia is in excess, and zinc hydroxide dissolves in excess ammonia."],
  answer:"• With a few drops of ammonia, **zinc hydroxide precipitate forms**\n• When Zn²⁺ is added to ammonia, the **ammonia is in excess** and zinc hydroxide is **soluble in excess ammonia**, so no precipitate remains",
  trap:"The order matters because it decides whether ammonia is in excess."},
 {q:"5(c)(i)",head:"Reading ΔH and the arrow",marks:2,topic:"Energetics",
  question:"NH₃ + 3F₂ ⇌ NF₃ + 3HF, ΔH = −870 kJ/mol. How does the equation show it is exothermic and reversible?",
  steps:["Negative ΔH = exothermic. Double arrow = reversible."],
  answer:"Exothermic: **ΔH is negative** (−870 kJ/mol).\nReversible: the **⇌ arrow** is used.",
  trap:"Describing reversibility in words instead of pointing to the arrow."},
 {q:"5(c)(ii)",head:"Reaction profile diagram",marks:3,topic:"Energetics",
  question:"Complete the profile: label reactants/products, Ea arrow, ΔH arrow.",
  steps:["Exothermic: products lower than reactants, hump in between.","Ea from reactant level to top of hump; ΔH from reactant level down to product level."],
  answer:"Reactants **NH₃(g) + 3F₂(g)** on the higher line, products **NF₃(g) + 3HF(g)** on the lower line; **Ea arrow up** from reactants to the peak; **ΔH arrow down** from reactant level to product level.",
  trap:"ΔH arrow must be vertical between the two energy levels, not diagonal along the curve."},
 {q:"5(c)(iii)",head:"Bond energy calculation",marks:4,topic:"Energetics",
  question:"Bond energies: N–H 390, F–F 150, N–F 270 kJ/mol; ΔH = −870. Calculate H–F bond energy.",
  steps:["Break: 3 N–H + 3 F–F = 3×390 + 3×150 = 1620 kJ.","ΔH = broken − formed, so formed = 1620 + 870 = 2490 kJ.","Formed bonds: 3 N–F + 3 H–F, so 3 H–F = 2490 − 3×270 = 1680."],
  answer:"Energy to break bonds = **1620 kJ**; energy released forming bonds = **2490 kJ**; H–F bond energy = 1680 ÷ 3 = **560 kJ/mol**.",
  trap:"Counting one N–H or one F–F — the equation has 3 of each bond broken."},
 {q:"5(d)",head:"Dot-and-cross NF₃",marks:3,topic:"Bonding",
  question:"Complete the dot-and-cross diagram of NF₃.",
  steps:["N shares one pair with each F (3 single bonds).","N keeps one lone pair; each F has three lone pairs — all octets complete."],
  answer:"Three **single N–F bonds** (shared dot-cross pairs), **one lone pair on N**, and **three lone pairs on each F**.",
  trap:"Forgetting nitrogen's lone pair — N has 5 outer electrons, 3 used in bonds."},
 {q:"6(a)",head:"Why homologous series react similarly",marks:1,topic:"Organic chemistry",
  question:"Why do alcohols have similar chemical properties?",
  steps:["Same functional group in every member."],
  answer:"They have the **same functional group** (−OH).",
  trap:"'Same general formula' alone — properties come from the functional group."},
 {q:"6(b)(i)",head:"Electrons in methanol",marks:1,topic:"Organic chemistry",
  question:"Alcohol A is methanol, CH₃OH. Number of electrons in one molecule?",
  steps:["C = 6, H = 1 each ×4, O = 8. Total 6 + 4 + 8."],
  answer:"**18 electrons**",
  trap:"Counting only outer electrons — the question asks total electrons."},
 {q:"6(b)(ii)",head:"Molecular formula of ethanol",marks:1,topic:"Organic chemistry",
  question:"State the molecular formula of B, CH₃CH₂OH.",
  steps:["Count atoms: 2 C, 6 H, 1 O."],
  answer:"**C₂H₆O**",
  trap:"C₂H₅OH is structural shorthand, not the molecular formula."},
 {q:"6(b)(iii)",head:"Name alcohol C",marks:1,topic:"Organic chemistry",
  question:"Name C, CH₃CH₂CH₂OH.",
  steps:["Three carbons, OH on carbon 1."],
  answer:"**Propan-1-ol**",
  trap:"'Propanol' without the locant is rejected."},
 {q:"6(b)(iv)",head:"Name alcohol D",marks:1,topic:"Organic chemistry",
  question:"Name D, CH₃CH(OH)CH₃.",
  steps:["Three carbons, OH on the middle carbon."],
  answer:"**Propan-2-ol**",
  trap:"C and D are isomers — the locant is the whole point."},
 {q:"6(c)",head:"Why C₃H₇OH does not identify C",marks:1,topic:"Organic chemistry",
  question:"Explain why C₃H₇OH does not identify alcohol C.",
  steps:["C₃H₇− has two arrangements; OH position is not shown."],
  answer:"C₃H₇OH could be **propan-1-ol or propan-2-ol** — it does not show which carbon the −OH group is on (structural isomers).",
  trap:"Saying the formula is wrong — it is correct but ambiguous."},
 {q:"6(d)",head:"Combustion of ethanol",marks:2,topic:"Organic chemistry",
  question:"Write the equation for complete combustion of ethanol.",
  steps:["Products CO₂ and H₂O only; balance C, then H, then O."],
  answer:"**CH₃CH₂OH + 3O₂ → 2CO₂ + 3H₂O**",
  trap:"Unbalanced oxygen — count O atoms last: 1 + 6 = 4 + 3."},
 {q:"6(e)(i)",head:"Oxidising agent for ethanol",marks:1,topic:"Organic chemistry",
  question:"Name the acidified aqueous oxidising agent used to oxidise ethanol (method 1).",
  steps:["Acidified potassium manganate(VII) (or dichromate(VI))."],
  answer:"**Potassium manganate(VII)** (acidified).",
  trap:"Oxidation state must be right: manganate(VII), not (VI)."},
 {q:"6(e)(ii)",head:"Product of ethanol oxidation",marks:1,topic:"Organic chemistry",
  question:"Chemical name of the organic product when ethanol is oxidised by method 1.",
  steps:["Ethanol → ethanoic acid on full oxidation."],
  answer:"**Ethanoic acid**",
  trap:"'Carboxylic acid' is the family, not the name."},
 {q:"6(e)(iii)",head:"Bacterial oxidation product",marks:1,topic:"Organic chemistry",
  question:"Name the food product when bacteria oxidise ethanol (method 2).",
  steps:["Bacteria turn wine/ethanol into vinegar."],
  answer:"**Vinegar**",
  trap:"The chemical is ethanoic acid; the food product asked for is vinegar."},
 {q:"6(f)(i)",head:"Ester displayed formula",marks:2,topic:"Organic chemistry",
  question:"Propan-2-ol + ethanoic acid (catalyst) → ester X. Draw displayed formula of X.",
  steps:["Ester link: −C(=O)−O− joining ethanoate part to the propan-2-yl group.","CH₃−C(=O)−O−CH(CH₃)₂ with all bonds shown."],
  answer:"Displayed formula of **propan-2-yl ethanoate**: CH₃−C(=O)−O−CH(CH₃)₂, with every atom and bond drawn, ester link −COO− clear.",
  trap:"Attaching O to the wrong carbon — propan-2-ol joins through its middle carbon."},
 {q:"6(f)(ii)",head:"Other esterification product",marks:1,topic:"Organic chemistry",
  question:"Name the other product formed with ester X.",
  steps:["Esterification is condensation: acid + alcohol → ester + water."],
  answer:"**Water**",
  trap:"Hydrogen is not formed — the OH and H combine as water."}
 ]
};
SOLVED_DATA["0620|2026|May/June|2|2"]={
 duration:"45 minutes",totalMarks:40,
 strategy:[
  "40 questions, 45 minutes. Recall questions first pass; calculation questions get one equation and a check of units/powers of ten.",
  "Eliminate options that break a rule: charges must balance, atoms must balance, oxidation numbers must change correctly.",
  "For 'which statement' questions, test each option against one memorised fact — three will contradict it.",
  "Organic structures: count carbons and check the functional group position before choosing.",
  "Never blank — guess after eliminating."
 ],
 cards:[
 {q:"1",head:"Particles in ice, water, steam",marks:1,topic:"States of matter",
  question:"Which statement about H₂O molecules in ice/water/steam is correct?",
  steps:["Solid particles vibrate about fixed positions; gas particles are furthest apart and fastest."],
  answer:"**D — molecules in ice are able to vibrate**",
  trap:"Steam molecules are furthest apart and fastest — options A–C reverse this."},
 {q:"2",head:"Cooling a sealed gas",marks:1,topic:"States of matter",
  question:"Sealed oxygen cooled 100 °C to 25 °C. Average kinetic energy and pressure change how?",
  steps:["Lower temperature = slower particles = fewer/less forceful wall collisions."],
  answer:"**A — kinetic energy decreases, pressure decreases**",
  trap:"Volume is fixed (sealed rigid container), so pressure falls with temperature."},
 {q:"3",head:"Mixture of compounds diagram",marks:1,topic:"Classification",
  question:"Two symbols represent different elements. Which diagram is a mixture of compounds?",
  steps:["Mixture of compounds: two or more different molecules, each containing both atom types bonded."],
  answer:"**C — two different compound molecules mixed**",
  trap:"Single atoms mixed = mixture of elements; identical molecules = pure compound."},
 {q:"4",head:"Why water is a compound",marks:1,topic:"Classification",
  question:"Which statement explains why water is a compound?",
  steps:["Compounds need chemical change to separate elements, fixed composition, new properties."],
  answer:"**A — hydrogen and oxygen can only be separated by chemical change**",
  trap:"Physical separation works for mixtures, not compounds."},
 {q:"5",head:"Same chemical properties",marks:1,topic:"Atomic structure",
  question:"Particles W(17p,18n,17e) X(16,18,18) Y(17,20,17) Z(18,20,18). Which two have same chemical properties?",
  steps:["Chemical properties depend on proton/electron number. W and Y both 17 protons — isotopes of chlorine."],
  answer:"**B — W and Y**",
  trap:"Neutron number changes mass, not chemistry."},
 {q:"6",head:"NaCl high melting point",marks:1,topic:"Bonding",
  question:"Why does sodium chloride have a high melting point?",
  steps:["Giant ionic lattice held by strong electrostatic attractions."],
  answer:"**A — strong ionic bonds**",
  trap:"No molecules in NaCl, so no intermolecular forces to break."},
 {q:"7",head:"Element as lubricant and cutting tool",marks:1,topic:"Bonding",
  question:"Element G used as lubricant (graphite) and cutting tools (diamond). Its structure?",
  steps:["Both are carbon allotropes with giant covalent lattices."],
  answer:"**A — giant covalent**",
  trap:"Graphite layers slide, diamond is hard — same giant covalent family."},
 {q:"8",head:"Formulas FeBr₂ and zinc nitrate",marks:1,topic:"Formulas",
  question:"Correct formulas of iron(II) bromide and zinc nitrate?",
  steps:["Fe²⁺ + 2Br⁻; Zn²⁺ + 2NO₃⁻ with brackets."],
  answer:"**B — FeBr₂ and Zn(NO₃)₂**",
  trap:"ZnNO₃ does not balance charges; nitrate needs brackets when doubled."},
 {q:"9",head:"Relative molecular mass definition",marks:1,topic:"Stoichiometry",
  question:"Which defines relative molecular mass?",
  steps:["Mr = sum of relative atomic masses of all atoms in molecule."],
  answer:"**A — sum of the relative atomic masses**",
  trap:"Option D defines relative atomic mass of an element."},
 {q:"10",head:"Limiting reactant hydrogen volume",marks:1,topic:"Stoichiometry",
  question:"Mg + 2HCl → MgCl₂ + H₂. 0.10 mol Mg added to 100 cm³ of 1.0 mol/dm³ HCl. Max H₂ volume at r.t.p.?",
  steps:["HCl moles = 0.100 × 1.0 = 0.10 mol. Needs 2 HCl per H₂, so H₂ = 0.050 mol.","Volume = 0.050 × 24 dm³."],
  answer:"**B — 1.2 dm³**",
  trap:"Mg is in excess — HCl is limiting. Using Mg gives 2.4 dm³, the planted answer."},
 {q:"11",head:"Electroplating with silver",marks:1,topic:"Electrolysis",
  question:"Electroplate copper spoon with silver: anode, cathode, electrolyte?",
  steps:["Object to plate = cathode; plating metal = anode; electrolyte contains plating metal ions."],
  answer:"**A — anode silver, cathode copper spoon, aqueous silver nitrate**",
  trap:"Silver ions must be in solution, so electrolyte is silver nitrate."},
 {q:"12",head:"Electrolysis of dilute sulfuric acid",marks:1,topic:"Electrolysis",
  question:"Dilute sulfuric acid, inert electrodes: product at anode?",
  steps:["OH⁻/water discharged at anode giving oxygen; H⁺ gives hydrogen at cathode."],
  answer:"**B — oxygen**",
  trap:"Sulfate ions stay in solution; water is discharged instead."},
 {q:"13",head:"Copper sulfate with copper electrodes",marks:1,topic:"Electrolysis",
  question:"CuSO₄(aq) electrolysed with copper electrodes: cathode mass, anode mass, colour?",
  steps:["Cu deposits on cathode (gains), anode dissolves (loses), Cu²⁺ concentration constant so colour stays."],
  answer:"**D — cathode increases, anode decreases, colour stays the same**",
  trap:"With inert electrodes colour fades; copper anode replaces Cu²⁺ ions."},
 {q:"14",head:"Bond energy calculation",marks:1,topic:"Energetics",
  question:"N₂ + 3F₂ → 2NF₃. Bond energies N≡N 950, F–F 150, N–F 280. Energy change?",
  steps:["Break: 950 + 3×150 = 1400. Form: 6 N–F = 6×280 = 1680.","ΔH = 1400 − 1680."],
  answer:"**B — −280 kJ/mol**",
  trap:"2NF₃ contains 6 N–F bonds, not 3."},
 {q:"15",head:"Concentrated sulfuric acid in esterification",marks:1,topic:"Organic chemistry",
  question:"Ethanol + ethanoic acid ⇌ ester + water. Why add concentrated sulfuric acid?",
  steps:["It speeds the reaction without being used up."],
  answer:"**D — acts as a catalyst**",
  trap:"Catalyst does not shift equilibrium position."},
 {q:"16",head:"Concentration and rate",marks:1,topic:"Rates",
  question:"Why does increasing concentration increase rate?",
  steps:["More particles per volume = more collisions per second."],
  answer:"**D — more collisions per second between particles**",
  trap:"Percentage successful / activation energy change with temperature/catalyst, not concentration."},
 {q:"17",head:"Haber process statements",marks:1,topic:"Haber process",
  question:"Statements: 1 H₂ from metal+acid, 2 N₂ from air, 3 H₂ from methane, 4 pressure 1 atm + iron catalyst. Correct ones?",
  steps:["Industrial H₂ from methane, N₂ from air, pressure ~200 atm."],
  answer:"**D — 2 and 3 only**",
  trap:"Iron catalyst is right but 1 atm pressure is wrong, so statement 4 fails."},
 {q:"18",head:"Oxidised species and oxidising agent",marks:1,topic:"Redox",
  question:"3SO₂ + Cr₂O₇²⁻ + 2H⁺ → 3SO₄²⁻ + 2Cr³⁺ + H₂O. What is oxidised, what is oxidising agent?",
  steps:["S in SO₂: +4 → +6 in sulfate, oxidised. Dichromate gains electrons / is reduced, so it is oxidising agent."],
  answer:"**C — SO₂ oxidised; Cr₂O₇²⁻ is oxidising agent**",
  trap:"Oxidising agent is itself reduced (Cr +6 → +3)."},
 {q:"19",head:"Ethanoic acid vs hydrochloric acid rate",marks:1,topic:"Acids",
  question:"Mg + excess HCl gives 70 cm³ H₂. Repeat with ethanoic acid, same conditions: rate and total volume?",
  steps:["Weak acid = lower H⁺ concentration, slower. Same moles Mg and excess acid = same total H₂."],
  answer:"**D — slower rate, 70 cm³ total**",
  trap:"Weak acid affects rate, not final volume when acid is in excess."},
 {q:"20",head:"Carbonate + acid products",marks:1,topic:"Acids",
  question:"Products of magnesium carbonate + dilute hydrochloric acid?",
  steps:["Carbonate + acid → salt + water + carbon dioxide."],
  answer:"**C — carbon dioxide, water and magnesium chloride**",
  trap:"Hydrogen comes from metal + acid, not carbonate + acid."},
 {q:"21",head:"Titration apparatus",marks:1,topic:"Titration",
  question:"HCl in flask with methyl orange; NaOH added until indicator just …: pipette/burette, dropwise, changes/disappears?",
  steps:["Measured acid by volumetric pipette; alkali from burette dropwise near end-point; indicator changes colour."],
  answer:"**C — volumetric pipette, dropwise, changes**",
  trap:"Indicator changes colour at end-point; it does not disappear."},
 {q:"22",head:"Precipitate pair",marks:1,topic:"Salts",
  question:"1 ammonium carbonate, 2 calcium sulfate, 3 potassium chloride, 4 sodium nitrate. Which pair gives precipitate?",
  steps:["Carbonate + calcium ions → insoluble calcium carbonate."],
  answer:"**A — 1 and 2**",
  trap:"Potassium/sodium/ammonium/nitrate salts are soluble — look for carbonate with Ca²⁺."},
 {q:"23",head:"Periodic Table statements",marks:1,topic:"Periodic table",
  question:"1 rows are groups, 2 order of proton number, 3 second column forms 2+ ions, 4 more metallic left→right. Correct?",
  steps:["Rows are periods; order is proton number; Group II forms 2+; metallic character decreases across."],
  answer:"**C — 2 and 3**",
  trap:"Groups are columns, periods are rows."},
 {q:"24",head:"Alkali metals trend",marks:1,topic:"Periodic table",
  question:"Which alkali metal statement is correct?",
  steps:["Down Group I: reactivity up, melting point down, density up, always 1 outer electron."],
  answer:"**C — sodium has higher melting point than potassium**",
  trap:"Potassium is more reactive and denser than sodium."},
 {q:"25",head:"Alloys malleability",marks:1,topic:"Alloys",
  question:"Alloy vs pure metal malleability and explanation?",
  steps:["Different-sized atoms disrupt layers, sliding is harder."],
  answer:"**B — less malleable; different-sized atoms slide less easily**",
  trap:"Alloys are harder and less malleable than pure metals."},
 {q:"26",head:"Aluminium and acid anomaly",marks:1,topic:"Reactivity",
  question:"Aluminium does not react with dilute HCl but zinc does. Explanation?",
  steps:["Aluminium is protected by an oxide layer despite being reactive."],
  answer:"**B — only aluminium is coated with a layer of its oxide**",
  trap:"Aluminium is above zinc in reactivity — the oxide coat hides it."},
 {q:"27",head:"Blast furnace equation",marks:1,topic:"Metal extraction",
  question:"Equation for extraction of iron from hematite?",
  steps:["Carbon monoxide reduces iron(III) oxide."],
  answer:"**A — Fe₂O₃ + 3CO → 2Fe + 3CO₂**",
  trap:"Hematite is Fe₂O₃, and CO is the reducing agent."},
 {q:"28",head:"Aluminium electrolysis electrodes",marks:1,topic:"Electrolysis",
  question:"Aluminium extracted by electrolysis, carbon electrodes, Al/O₂/CO₂ produced. Correct statement?",
  steps:["Al³⁺ reduced at cathode; oxide ions discharged at anode forming oxygen, which burns carbon anode to CO₂."],
  answer:"**B — oxygen is produced at the carbon anode (and reacts with it to form CO₂)**",
  trap:"Reduction of aluminium ions happens at the cathode, not anode."},
 {q:"29",head:"Photosynthesis equation",marks:1,topic:"Environment",
  question:"Equation for photosynthesis?",
  steps:["CO₂ + water → glucose + oxygen, balanced 6,6,1,6."],
  answer:"**B — 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂**",
  trap:"Option D is respiration, the reverse."},
 {q:"30",head:"Catalytic converters",marks:1,topic:"Environment",
  question:"Correct statement about catalytic converter catalysts?",
  steps:["They convert NOₓ (and CO) to harmless gases; catalyst not used up."],
  answer:"**C — they remove oxides of nitrogen from exhaust**",
  trap:"Catalysts are not used up, so not replaced for that reason."},
 {q:"31",head:"Global warming and acid rain strategies",marks:1,topic:"Environment",
  question:"Which row: reducing global warming + reducing acid rain?",
  steps:["Livestock farming cut reduces methane; catalytic converters cut NOₓ causing acid rain."],
  answer:"**C — reduce livestock farming; use catalytic converters**",
  trap:"Low-sulfur fuels reduce acid rain, not global warming directly."},
 {q:"32",head:"Two hydrocarbons compared",marks:1,topic:"Organic chemistry",
  question:"Two hydrocarbon structures, both containing six carbons but different hydrogen counts. Correct statement?",
  steps:["Same carbon number → same moles CO₂ on complete combustion. Different H count → not isomers, different general formula."],
  answer:"**D — same volume of CO₂ on complete combustion**",
  trap:"Isomers need identical molecular formula, including hydrogens."},
 {q:"33",head:"Correct organic structure",marks:1,topic:"Organic chemistry",
  question:"Names/structures: propanoic acid, propene, propan-1-ol, propan-2-ol as drawn. Which is correct?",
  steps:["Check each: propan-1-ol CH₃CH₂CH₂OH is drawn correctly; others have wrong bonding/formulas."],
  answer:"**C — propan-1-ol**",
  trap:"Count hydrogens on each carbon — valency must be four."},
 {q:"34",head:"Substitution reaction",marks:1,topic:"Organic chemistry",
  question:"Which equation is substitution?",
  steps:["Chloroalkane + Cl₂ → more substituted chloroalkane + HCl: one atom swapped."],
  answer:"**A — CH₃CH₂Cl + Cl₂ → CH₃CHCl₂ + HCl**",
  trap:"Addition adds across C=C with one product; substitution gives HCl too."},
 {q:"35",head:"Bromine addition product",marks:1,topic:"Organic chemistry",
  question:"Which reacts rapidly with bromine to give CH₃CHBrCHBrCH₃?",
  steps:["Br adds across C=C between carbons 2–3: but-2-ene."],
  answer:"**C — CH₃CH=CHCH₃**",
  trap:"But-1-ene would put Br on carbons 1 and 2."},
 {q:"36",head:"PET polymer structure",marks:1,topic:"Polymers",
  question:"Which structure represents PET?",
  steps:["PET is a polyester: ester links −COO− with benzene ring, no nitrogen."],
  answer:"**A — polyester (ester links) structure**",
  trap:"Structures with N−H are polyamides like nylon."},
 {q:"37",head:"Nylon structure",marks:1,topic:"Polymers",
  question:"Which diagram shows nylon?",
  steps:["Nylon is a polyamide: −CO−NH− links repeating."],
  answer:"**D — polyamide structure with −CONH− links**",
  trap:"Ester links mean polyester, amide links mean nylon."},
 {q:"38",head:"Chromatography set-up",marks:1,topic:"Separation",
  question:"Correct chromatography apparatus diagram?",
  steps:["Ink spot above solvent level, paper vertical, solvent rises through spot."],
  answer:"**C — spot above solvent, paper hanging into solvent**",
  trap:"Spot below solvent dissolves into solvent and no separation occurs."},
 {q:"39",head:"Drinking water from sea water",marks:1,topic:"Separation",
  question:"Process to produce drinking water from sea water?",
  steps:["Evaporate and condense pure water, leaving salt behind."],
  answer:"**B — distillation**",
  trap:"Filtration/chlorination do not remove dissolved salt."},
 {q:"40",head:"Orange-red flame test",marks:1,topic:"Chemical tests",
  question:"Orange-red flame test: Li⁺, Cu²⁺, K⁺ or Ca²⁺?",
  steps:["Flames: Li red, Cu blue-green, K lilac, Ca orange-red."],
  answer:"**D — Ca²⁺**",
  trap:"Lithium is crimson/red; calcium is orange-red."}
 ]
};
};

SOLVED_LOADERS["0625"]=function(){
/* Solved data: Physics 0625 — own explanations from the official mark schemes. */
SOLVED_DATA["0625|2026|May/June|4|2"]={
 duration:"1 hour 15 minutes",totalMarks:80,
 strategy:[
  "80 marks in 75 minutes — under a minute a mark. Write the equation first, substitute, then answer with the unit: that order banks method marks even if arithmetic slips.",
  "Definitions must be word-perfect in meaning: impulse, principal focus, electric field, ultrasound, light-year. Learn them as one memorised sentence each.",
  "Particle explanations follow a pattern: particles move / collide / transfer energy, then the result. Three marks = three linked points.",
  "Watch powers of ten and unit conversions (minutes to seconds, cm² to m², light-years to metres) — they are where marks hide.",
  "g = 9.8 m/s². In force questions, resultant force means thrust minus weight, not thrust alone."
 ],
 cards:[
 {q:"1(a)(i)",head:"Reading a speed–time graph",marks:3,topic:"Motion",
  question:"Speed–time graph for a car: A to B is a straight line rising to 14 m/s, C to D is horizontal, D to E curves down to rest at 18 s. State the motion between A and B, C and D, and D and E.",
  steps:["Gradient of speed–time graph = acceleration.","Straight rising line: constant gradient. Horizontal: zero gradient. Curve getting steeper downwards: deceleration growing."],
  answer:"• A and B: **constant acceleration**\n• C and D: **constant speed**\n• D and E: **increasing deceleration** (decelerating more and more steeply)",
  trap:"Saying 'decreasing acceleration' for D to E — the speed falls faster and faster, so deceleration increases."},
 {q:"1(a)(ii)",head:"Distance from graph area",marks:2,topic:"Motion",
  question:"Calculate the distance travelled between time = 0 and time = 18 s (maximum speed 14 m/s).",
  steps:["Distance = area under the speed–time graph.","Count squares or estimate the area: roughly ½ × 18 × 14, a little more because of the curved section."],
  answer:"Distance ≈ **130 m**",
  trap:"Using distance = speed × time with 14 m/s — the car is only at top speed for part of the journey."},
 {q:"1(b)(i)",head:"What makes a vector",marks:1,topic:"Motion",
  question:"Complete: a vector quantity has magnitude (size) and …",
  steps:["Scalar = size only. Vector = size plus one more thing."],
  answer:"…and **direction**.",
  trap:"'Unit' — every quantity has a unit; direction is what makes a vector."},
 {q:"1(b)(ii)",head:"Picking out the vectors",marks:2,topic:"Motion",
  question:"Underline each vector: acceleration, electric field strength, energy, mass, time, weight.",
  steps:["Ask of each: does direction matter? Acceleration, field strength and weight (a force) all have direction.","Energy, mass and time are scalars."],
  answer:"Vectors: **acceleration, electric field strength, weight**.",
  trap:"Mass vs weight — mass is scalar, weight is a force and therefore a vector. Extra wrong underlines cancel marks."},
 {q:"2(a)(i)",head:"Force on an orbiting satellite",marks:1,topic:"Forces and motion",
  question:"A satellite is in a circular orbit around the Earth. State the direction of the force acting on it.",
  steps:["Circular motion needs a centripetal force pointing to the centre of the circle."],
  answer:"**Towards the centre of the orbit** (towards the Earth), perpendicular to its motion.",
  trap:"'Forwards, in the direction of travel' — gravity pulls it inwards, which is what bends its path into a circle."},
 {q:"2(a)(ii)",head:"Rocket acceleration with weight",marks:3,topic:"Forces and motion",
  question:"Initial mass of rocket and satellite 1.5 × 10⁴ kg; initial thrust 1.9 × 10⁵ N. Calculate the initial acceleration.",
  steps:["Resultant force = thrust − weight = 1.9 × 10⁵ − 1.5 × 10⁴ × 9.8 = 43 000 N.","a = F/m = 43 000 ÷ 1.5 × 10⁴."],
  answer:"a = **2.9 m/s²**",
  trap:"Dividing thrust by mass alone (13 m/s²) — gravity pulls back, so use the resultant force."},
 {q:"2(b)(i)",head:"Gas pressure in particles",marks:3,topic:"Particle model",
  question:"Explain, in terms of particles, how helium gas exerts pressure on the inside of a balloon.",
  steps:["Three linked points: particles move fast; they collide with walls; collisions exert force over area."],
  answer:"• Helium particles **move rapidly** with high kinetic energy\n• They **collide with the inside walls** of the balloon, changing momentum\n• Each collision exerts a **force on the wall**; pressure is this total force per unit area",
  trap:"'Particles push each other' — pressure on the balloon comes from collisions with its walls."},
 {q:"2(b)(ii)",head:"Kelvin to Celsius",marks:1,topic:"Thermal physics",
  question:"Air temperature at the balloon's highest point is 228 K. Determine it in °C.",
  steps:["°C = K − 273."],
  answer:"228 − 273 = **−45 °C**",
  trap:"Adding 273 — kelvin values are larger, so subtract."},
 {q:"3(a)(i)",head:"Mass from flow rate (show that)",marks:2,topic:"Thermal physics",
  question:"Water density 1000 kg/m³ flows at 0.0045 m³/min. Show that the mass leaving in 4.0 min is 18 kg.",
  steps:["Volume in 4.0 min = 0.0045 × 4.0 = 0.018 m³.","Mass = density × volume = 1000 × 0.018."],
  answer:"m = ρV = 1000 × 0.0045 × 4.0 = **18 kg** ✓",
  trap:"Forgetting the 4.0 minutes — the flow rate is per minute."},
 {q:"3(a)(ii)",head:"Heating water, mcΔθ",marks:2,topic:"Thermal physics",
  question:"Specific heat capacity of water 4200 J/(kg °C). Calculate the energy to heat 18 kg from 15 °C to 38 °C.",
  steps:["Δθ = 38 − 15 = 23 °C.","E = mcΔθ = 18 × 4200 × 23."],
  answer:"E = **1.7 × 10⁶ J**",
  trap:"Using 38 instead of the temperature change 23."},
 {q:"3(a)(iii)",head:"Power from energy and time",marks:2,topic:"Thermal physics",
  question:"That energy is transferred in 4.0 min. Calculate the power transferred to the water.",
  steps:["Convert time: 4.0 min = 240 s.","P = E/t = 1.7 × 10⁶ ÷ 240."],
  answer:"P ≈ **7100 W** (7.1 kW)",
  trap:"Dividing by 4.0 instead of 240 — power needs seconds."},
 {q:"3(b)",head:"Hotter water at same power",marks:1,topic:"Thermal physics",
  question:"At another time the leaving water is hotter, but power supplied is constant. Suggest one reason.",
  steps:["Same power heating less water per second, or water starting warmer, gives a bigger temperature rise."],
  answer:"The **flow rate is lower** (smaller mass of water per minute is heated), so each kilogram gains more energy.",
  trap:"'The heater is more powerful' — the question says power is constant."},
 {q:"4(a)",head:"Define impulse",marks:1,topic:"Momentum",
  question:"Define 'impulse' in words.",
  steps:["One memorised sentence: force × time, equal to change of momentum."],
  answer:"Impulse is **force × time** (equal to the change of momentum).",
  trap:"Writing only the symbol equation — the question asks for words."},
 {q:"4(b)(i)",head:"Force stopping a landing",marks:2,topic:"Momentum",
  question:"A 55 kg student lands at 4.6 m/s and stops in 0.95 s. Calculate the resultant force as she stops.",
  steps:["Change of momentum = 55 × 4.6 = 253 kg m/s.","F = Δp/t = 253 ÷ 0.95."],
  answer:"F ≈ **270 N**",
  trap:"Using F = ma with a = 4.6 — acceleration is Δv/t, so divide by 0.95."},
 {q:"4(b)(ii)",head:"Why bend your knees",marks:3,topic:"Momentum",
  question:"She bends her knees as she lands. Explain how this prevents injury, using force, momentum and time.",
  steps:["Same momentum change either way — that is fixed.","Bending knees stretches the stopping time.","F = Δp/t: longer time, smaller force."],
  answer:"• Her **change of momentum is the same** however she lands\n• Bending her knees **increases the time** taken to stop\n• Since force = change of momentum ÷ time, the **force on her body is smaller**, so she is not injured",
  trap:"Saying bending knees reduces momentum — momentum change is fixed; only time and force change."},
 {q:"4(b)(iii)",head:"Pressure under feet",marks:2,topic:"Pressure",
  question:"Contact area 380 cm², weight 530 N. Calculate the pressure, with unit.",
  steps:["p = F/A = 530 ÷ 380."],
  answer:"p = **1.4 N/cm²**",
  trap:"Mixing units: 530 ÷ 380 gives N/cm². For pascals, convert area to 0.038 m² first (1.4 × 10⁴ Pa)."},
 {q:"5(a)",head:"Evaporation cools skin",marks:3,topic:"Particle model",
  question:"A student wets his skin with cold water; it evaporates. Explain in particles why skin temperature decreases.",
  steps:["Energy transfers from skin to water.","Fastest particles escape the surface.","What remains has lower average kinetic energy."],
  answer:"• **Thermal energy transfers from the skin to the water**\n• The **most energetic water particles escape** from the surface as vapour\n• The remaining particles have **lower average kinetic energy**, so the temperature falls",
  trap:"'Cold spreads into the skin' — energy moves from skin to water, and escaping fast particles carry it away."},
 {q:"5(b)",head:"Rate of evaporation factors",marks:2,topic:"Particle model",
  question:"Wet clothes hang on a line outdoors. State two factors affecting the rate of evaporation.",
  steps:["Pick any two: temperature, wind, surface area, humidity."],
  answer:"• **Air temperature** (higher = faster)\n• **Wind speed** (more wind = faster); also surface area of the clothes and humidity",
  trap:"'Amount of water' — that affects how long drying takes, not the rate."},
 {q:"6(a)",head:"Principal focus definition",marks:2,topic:"Light",
  question:"Complete: the principal focus of a lens is a point on the principal axis where …",
  steps:["Think of parallel rays entering a converging lens."],
  answer:"…**rays parallel to the principal axis converge** (meet) after passing through the lens.",
  trap:"'Rays cross' without 'parallel to the principal axis' — that phrase carries the mark."},
 {q:"6(b)",head:"Ray diagram for a lens",marks:3,topic:"Light",
  question:"Full-scale diagram of a converging lens, object O, focal points F marked. Draw two rays to locate the image and label it I.",
  steps:["Ray 1: from the top of O parallel to the axis, refracted through the far F.","Ray 2: from the top of O straight through the centre of the lens, undeviated.","Image I stands where the rays cross, arrow from axis to crossing point."],
  answer:"Two correct rays (parallel-then-through-F, and through-centre) crossing at the top of an inverted image labelled **I** on the far side of the lens.",
  trap:"Refracting at the lens surfaces instead of the centre line, or drawing extra wrong rays — two clean rays only."},
 {q:"6(c)",head:"Lowest-frequency EM radiation",marks:1,topic:"Electromagnetic spectrum",
  question:"State the region of the electromagnetic spectrum with the lowest frequency.",
  steps:["Order by frequency: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma."],
  answer:"**Radio waves**",
  trap:"Gamma rays — those have the highest frequency."},
 {q:"7(a)(i)",head:"How a loudspeaker works",marks:3,topic:"Sound and magnetism",
  question:"Complete: a changing magnetic field is produced by the … in the coil. It interacts with the field due to the …. The cone vibrates; vibration of the … transfers energy as sound.",
  steps:["Current in coil makes the changing field; permanent magnet provides the other field; cone vibrates the air."],
  answer:"• the **(alternating) current** in the coil\n• the **(permanent) magnet**\n• the **air (particles)**",
  trap:"'Induced current' — the current is supplied to the coil, not induced."},
 {q:"7(a)(ii)",head:"Wavelength of sound",marks:2,topic:"Waves",
  question:"Frequency 440 Hz, speed of sound 340 m/s. Calculate the wavelength, with unit.",
  steps:["v = fλ, so λ = v/f = 340 ÷ 440."],
  answer:"λ = **0.77 m**",
  trap:"Multiplying 340 × 440 — rearrange v = fλ first."},
 {q:"7(b)",head:"Define ultrasound",marks:1,topic:"Sound",
  question:"Define 'ultrasound'.",
  steps:["Sound above the limit of human hearing."],
  answer:"Sound with frequency **above 20 kHz** (above the range of human hearing).",
  trap:"'Very loud sound' — ultrasound is about frequency, not loudness."},
 {q:"8(a)(i)",head:"Electric field definition",marks:2,topic:"Electricity",
  question:"Complete: an electric field is a region where … experiences ….",
  steps:["Two blanks: what is placed there, and what happens to it."],
  answer:"…a **charged particle** (charge) experiences a **force**.",
  trap:"Mentioning magnetism — that is a different field and contradicts the definition."},
 {q:"8(a)(ii)",head:"Field between parallel plates",marks:2,topic:"Electricity",
  question:"Two parallel oppositely charged plates (negative on top, positive below). Draw four field lines between them.",
  steps:["Uniform field: straight, parallel, evenly spaced lines perpendicular to the plates.","Arrows point from positive to negative — upwards here."],
  answer:"Four **straight, evenly spaced, parallel lines** perpendicular to the plates, arrows pointing **up towards the negative plate**.",
  trap:"Curved lines or arrows towards the positive plate — field direction is + to −."},
 {q:"8(b)(i)",head:"Identifying the fuse",marks:1,topic:"Electricity",
  question:"Circuit with thermistor, component X and a relay operating a lamp. Identify component X (in series in the lamp circuit).",
  steps:["The safety component in series is the fuse."],
  answer:"**Fuse**",
  trap:"'Resistor' — X is the protective fuse in the lamp circuit."},
 {q:"8(b)(ii)",head:"Thermistor and relay explanation",marks:3,topic:"Electricity",
  question:"Temperature increases and the lamp lights. Complete the explanation in terms of p.d. and resistance.",
  steps:["Thermistor resistance falls as temperature rises.","More of the supply p.d. appears across the relay coil.","Stronger magnetic field pulls the switch closed."],
  answer:"When temperature increases, the **resistance** of the thermistor **decreases**. This causes the p.d. across the **relay coil** to increase. The magnetic field **gets stronger** and attracts **the switch**, lighting the lamp.",
  trap:"Saying thermistor resistance increases with temperature — it is the opposite of a metal wire."},
 {q:"8(b)(iii)",head:"Charge from current",marks:2,topic:"Electricity",
  question:"Lamp current 3.2 A. Calculate charge flowing in 120 s.",
  steps:["Q = It = 3.2 × 120."],
  answer:"Q = **380 C**",
  trap:"Dividing current by time — charge is current multiplied by time."},
 {q:"9(a)(i)",head:"Isotopes compared",marks:1,topic:"Radioactivity",
  question:"State one similarity and one difference in the nuclei of isotopes of the same element.",
  steps:["Same element = same protons. Isotopes differ in neutrons."],
  answer:"Similarity: **same number of protons**. Difference: **different number of neutrons** (different nucleon number).",
  trap:"Talking about electrons — the question is about nuclei, and electrons are the same anyway."},
 {q:"9(a)(ii)",head:"Carbon-14 decay graph",marks:3,topic:"Radioactivity",
  question:"Tree dies with 16 μg of carbon-14, half-life 5700 years. Sketch mass against time for 15 000 years, labelling one point.",
  steps:["Halve every 5700 years: 16 → 8 μg at 5700 years → 4 μg at 11 400 years.","Draw a smooth curve of decreasing gradient that never reaches zero."],
  answer:"Smooth **decay curve** from (0, 16 μg) through **(5700 years, 8 μg)** and (11 400 years, 4 μg), flattening towards the time axis without touching it.",
  trap:"Straight line to zero — decay is exponential, halving each half-life."},
 {q:"9(b)",head:"Background radiation",marks:1,topic:"Radioactivity",
  question:"Complete: ionising nuclear radiation always present in the environment is known as … radiation.",
  steps:["The everyday unavoidable radiation has a one-word name."],
  answer:"**Background** radiation",
  trap:"'Cosmic' — cosmic rays are one source of background radiation, not its name."},
 {q:"9(c)",head:"Source of background radiation",marks:1,topic:"Radioactivity",
  question:"State one source making a significant contribution to background radiation.",
  steps:["Biggest source in most places: radon gas from rocks."],
  answer:"**Radon gas** (also acceptable: rocks/buildings, food and drink, cosmic rays).",
  trap:"Medical X-rays or nuclear weapons testing — not significant background sources."},
 {q:"10(a)(i)",head:"Nuclear fission described",marks:3,topic:"Nuclear physics",
  question:"Describe the process when heavy nuclei undergo fission in a power station.",
  steps:["Neutron in, nucleus splits, energy out — three points."],
  answer:"• A **neutron is absorbed by a heavy nucleus** (such as uranium-235)\n• The nucleus **splits into smaller daughter nuclei**, releasing more neutrons\n• **Large amounts of energy** are released",
  trap:"'Energy is created' — energy is released/transferred, never created."},
 {q:"10(a)(ii)",head:"From fission to electricity",marks:2,topic:"Nuclear physics",
  question:"Complete: thermal energy heats … to produce … at high pressure. This drives a … connected to a generator.",
  steps:["Same chain as a fossil-fuel station after the boiler."],
  answer:"…heats **water** to produce **steam** at high pressure, driving a **turbine**.",
  trap:"'Water vapour' for steam is not accepted here — write steam."},
 {q:"10(a)(iii)",head:"Nuclear vs solar cells",marks:2,topic:"Energy resources",
  question:"One advantage and one disadvantage of nuclear energy compared with solar cells.",
  steps:["Advantage: reliability. Disadvantage: waste/danger."],
  answer:"Advantage: **generates electricity 24 hours a day**, independent of sunlight and weather.\nDisadvantage: produces **hazardous radioactive waste** that must be stored safely for a long time.",
  trap:"Unqualified 'expensive' — say what is expensive or pick waste/reliability points."},
 {q:"10(b)",head:"Energy not from the Sun",marks:1,topic:"Energy resources",
  question:"State one other energy resource which does not have the Sun as its main source.",
  steps:["Think Moon gravity or Earth's internal heat."],
  answer:"**Tidal** energy (or **geothermal**).",
  trap:"Wind or hydroelectric — both are driven by the Sun heating the Earth."},
 {q:"11(a)",head:"Matching astronomical times",marks:2,topic:"Astrophysics",
  question:"Match: Earth orbits Sun once; Earth rotates once; light travels Sun to Earth; Moon orbits Earth once — to 8.3 minutes, 24 hours, 1 month, 365 days.",
  steps:["Rotation = day. Orbit = year. Moon = month. Light = minutes."],
  answer:"• Earth orbits the Sun once — **365 days**\n• Earth rotates once on its axis — **24 hours**\n• Light travels from Sun to Earth — **8.3 minutes**\n• Moon orbits the Earth once — **1 month**",
  trap:"Swapping Moon and Earth orbits — the Moon's orbit is the month."},
 {q:"11(b)",head:"Jupiter's orbital period (show that)",marks:3,topic:"Astrophysics",
  question:"Jupiter orbit radius 7.78 × 10⁸ km, orbital speed 4.70 × 10⁴ km/h. Show the period is 11.9 years.",
  steps:["Period = circumference ÷ speed = 2πr/v.","= 2π × 7.78 × 10⁸ ÷ 4.70 × 10⁴ = 104 000 hours.","Convert: ÷ 24 ÷ 365."],
  answer:"T = 2π(7.78 × 10⁸)/(4.70 × 10⁴) = 1.04 × 10⁵ hours = **11.9 years** ✓",
  trap:"Forgetting to convert hours to years, or using diameter instead of circumference."},
 {q:"11(c)(i)",head:"Define light-year",marks:1,topic:"Astrophysics",
  question:"Define a 'light-year' in words.",
  steps:["It is a distance, not a time."],
  answer:"The **distance travelled by light in one year** (in a vacuum).",
  trap:"'Time light takes' — a light-year measures distance."},
 {q:"11(c)(ii)",head:"Hubble's law speed",marks:2,topic:"Astrophysics",
  question:"Galaxy 1.6 × 10⁸ light-years away; Hubble constant 2.2 × 10⁻¹⁸ per second. Calculate its recessional speed in m/s.",
  steps:["Convert distance: 1 light-year ≈ 9.5 × 10¹⁵ m, so d = 1.6 × 10⁸ × 9.5 × 10¹⁵ m.","v = H₀d = 2.2 × 10⁻¹⁸ × d."],
  answer:"v = **3.3 × 10⁶ m/s**",
  trap:"Using light-years directly with H₀ in per second — convert to metres first."}
 ]
};
SOLVED_DATA["0625|2026|May/June|2|2"]={
 duration:"45 minutes",totalMarks:40,
 strategy:[
  "40 questions in 45 minutes — about a minute each. If a calculation stalls, mark it and move on; come back with spare time.",
  "Eliminate first: usually two options are clearly wrong. Then decide between the survivors with one equation or definition.",
  "For calculation questions, estimate before looking at options — the distractors are built from the common wrong method.",
  "Graph questions: name what gradient and area mean before choosing.",
  "Never leave a blank. A guess costs nothing."
 ],
 cards:[
 {q:"1",head:"Measuring a clay cylinder's volume",marks:1,topic:"Measurement",
  question:"Clay cylinder with length and diameter shown. Which apparatus determines its volume: protractor, ruler, syringe or stopwatch?",
  steps:["Volume = πr² × length, so measure diameter and length — both lengths."],
  answer:"**B — a ruler**",
  trap:"A syringe measures liquid volume; this is a solid measured from its dimensions."},
 {q:"2",head:"Constant acceleration on speed–time graph",marks:1,topic:"Motion",
  question:"Speed–time graph P–Q rising straight, Q–R horizontal, R–S falling straight, S–T curved. Which sections show constant, non-zero acceleration?",
  steps:["Acceleration = gradient. Constant non-zero gradient = straight sloping line."],
  answer:"**B — PQ and RS only**",
  trap:"QR is constant speed (zero acceleration) and ST has changing gradient."},
 {q:"3",head:"Unit of weight",marks:1,topic:"Forces",
  question:"Which is a unit of weight: kilogram, kilojoule, kilometre or kilonewton?",
  steps:["Weight is a force, measured in newtons."],
  answer:"**D — kilonewton**",
  trap:"Kilogram is mass, not weight."},
 {q:"4",head:"Complete description of equilibrium",marks:1,topic:"Forces",
  question:"Which statement completely describes an object in equilibrium?",
  steps:["Equilibrium needs no resultant force and no resultant turning effect (moment)."],
  answer:"**C — no resultant force and no resultant turning effect**",
  trap:"Forces can act in equilibrium — they just balance. 'No forces' is wrong."},
 {q:"5",head:"Counterbalance moments",marks:1,topic:"Moments",
  question:"Model plane (3.5 N) on a uniform rod (0.50 N) balanced by a counterbalance, distances as shown. Weight of counterbalance?",
  steps:["Moments about the pivot balance: clockwise moments = anticlockwise moments, including the rod's weight acting at its centre.","Solving with the distances shown gives 2.8 N."],
  answer:"**B — 2.8 N**",
  trap:"Forgetting the rod's own weight — it acts at the rod's centre and contributes a moment."},
 {q:"6",head:"Acceleration from force and time",marks:1,topic:"Forces and motion",
  question:"0.50 kg car, resultant force 2.0 N for 3.0 s from rest. Maximum speed?",
  steps:["a = F/m = 2.0/0.50 = 4.0 m/s². Δv = at = 4.0 × 3.0."],
  answer:"**D — 12 m/s**",
  trap:"Stopping at a = 4.0 m/s² — that is acceleration, not speed."},
 {q:"7",head:"Energy wasted downhill",marks:1,topic:"Energy",
  question:"Cyclist + bike 80 kg, hill height 50 m, speed at bottom 20 m/s. Energy wasted?",
  steps:["GPE lost = mgh = 80 × 10 × 50 = 40 kJ. KE gained = ½mv² = ½ × 80 × 400 = 16 kJ.","Wasted = 40 − 16 = 24 kJ."],
  answer:"**C — between 20 kJ and 30 kJ**",
  trap:"Answering the KE (16 kJ) — wasted is the difference."},
 {q:"8",head:"Energy resource not from the Sun",marks:1,topic:"Energy resources",
  question:"Which does not depend on the Sun: coal, geothermal, hydroelectric or wind?",
  steps:["Coal, hydro and wind all trace back to solar heating. Geothermal is Earth's internal heat."],
  answer:"**B — geothermal**",
  trap:"Coal feels non-solar, but it stored ancient sunlight."},
 {q:"9",head:"Pressure at depth variables",marks:1,topic:"Pressure",
  question:"Whale at 3000 m in sea water. Besides g, which variables determine water pressure?",
  steps:["p = ρgh: density, g and depth only."],
  answer:"**B — depth and water density only**",
  trap:"Mass and surface area of the whale do not affect pressure at a depth."},
 {q:"10",head:"Liquid compared with gas",marks:1,topic:"Particle model",
  question:"Liquid heated above boiling point becomes gas. Compare particle spacing and average speed.",
  steps:["Gas particles are far apart and move faster (higher temperature)."],
  answer:"**D — spacing smaller in liquid, average speed smaller in liquid**",
  trap:"Both quantities increase on boiling — spacing and speed."},
 {q:"11",head:"Compressing a gas in a syringe",marks:1,topic:"Particle model",
  question:"Sealed syringe at constant temperature, plunger pushed in. What happens to collisions and pressure?",
  steps:["Same particles in smaller volume hit walls more often, so pressure rises."],
  answer:"**D — hit walls more frequently, pressure increases**",
  trap:"Temperature is constant, so particle speed is unchanged — only collision frequency changes."},
 {q:"12",head:"Pressure–volume graph",marks:1,topic:"Particle model",
  question:"Gas at constant temperature, pressure p, volume V. Which graph shows p against V?",
  steps:["Boyle's law: pV = constant, so p is inversely proportional to V — a curve falling towards both axes."],
  answer:"**C — the inverse-proportion curve**",
  trap:"A straight line down is not inverse proportion; look for the curve that never touches the axes."},
 {q:"13",head:"Mass heated by 900 kJ",marks:1,topic:"Thermal physics",
  question:"900 kJ heats water from 20 °C to 45 °C, c = 4200 J/(kg °C). Mass heated?",
  steps:["m = E/(cΔθ) = 900 000 ÷ (4200 × 25)."],
  answer:"**C — 8.6 kg**",
  trap:"Using Δθ = 45 or forgetting kJ → J gives the tiny/huge distractors."},
 {q:"14",head:"Where evaporation happens",marks:1,topic:"Particle model",
  question:"Liquid heated slowly and evaporates. From where do the more-energetic molecules leave?",
  steps:["Evaporation is a surface process — fast molecules escape from the surface."],
  answer:"**A — from the surface of the liquid**",
  trap:"Boiling happens throughout; evaporation only at the surface."},
 {q:"15",head:"Mass–time graphs: boiling vs evaporation",marks:1,topic:"Thermal physics",
  question:"Tall container heated until water boils; shallow dish kept warm with a fan. Which mass–time graphs are correct?",
  steps:["Tall container: mass stays constant until boiling, then falls steadily.","Shallow dish: evaporation from the start, mass falls steadily from time zero."],
  answer:"**A — flat-then-falling for the tall container, falling from the start for the dish**",
  trap:"Evaporation does not wait for boiling — the warm dish loses mass immediately."},
 {q:"16",head:"Increasing thermal radiation",marks:1,topic:"Thermal physics",
  question:"Warm black surface emits radiation. Which changes increase emission: 1 hotter, 2 white surface, 3 smaller area?",
  steps:["Hotter, darker and larger area all emit more. Only 1 helps here."],
  answer:"**D — 1 only**",
  trap:"Black already emits best; white and smaller area both reduce emission."},
 {q:"17",head:"Wavelength from displacement–time graph",marks:1,topic:"Waves",
  question:"Displacement–time graph, wave speed 2.0 m/s, one cycle takes 8.0 s. Wavelength?",
  steps:["Period T = 8.0 s. λ = vT = 2.0 × 8.0."],
  answer:"**D — 16 m**",
  trap:"1.2 m is the amplitude, 8.0 is the period — multiply by speed for wavelength."},
 {q:"18",head:"Wavelength in glass",marks:1,topic:"Light",
  question:"Red light slows from 3.0 × 10⁸ to 2.1 × 10⁸ m/s entering glass; wavelength in air 620 nm. Wavelength in glass?",
  steps:["Frequency is constant, so λ scales with speed: 620 × 2.1/3.0."],
  answer:"**A — 430 nm**",
  trap:"Wavelength does not stay 620 nm — frequency stays constant, wavelength shrinks."},
 {q:"19",head:"Plane mirror image",marks:1,topic:"Light",
  question:"Description of an image in a plane mirror?",
  steps:["Plane mirror: upright, same size, virtual (behind mirror)."],
  answer:"**B — upright and virtual**",
  trap:"Virtual means it cannot be formed on a screen."},
 {q:"20",head:"Angle of reflection equals…",marks:1,topic:"Light",
  question:"Which angle always equals the angle of reflection?",
  steps:["Angles of incidence and reflection are measured from the normal."],
  answer:"**B — angle between incident ray and the normal**",
  trap:"Angles with the mirror surface are the complements — the law uses the normal."},
 {q:"21",head:"Short sight correction",marks:1,topic:"Light",
  question:"Short-sighted student views a distant tree. Where is the image formed, and which lens corrects it?",
  steps:["Short sight: eye focuses distant objects in front of the retina. Diverging lens spreads rays to push focus back."],
  answer:"**D — in front of retina, diverging lens**",
  trap:"Converging lenses correct long sight, where the image forms behind the retina."},
 {q:"22",head:"Digital signals",marks:1,topic:"Waves and signals",
  question:"Which statement about digital signals is correct?",
  steps:["Digital = discrete values, 1 or 0 (on/off)."],
  answer:"**D — digital signals have values of 1 or 0**",
  trap:"Digital can carry sound and high data rates — the other options are false."},
 {q:"23",head:"Louder sound, same pitch",marks:1,topic:"Sound",
  question:"Pitch constant, loudness increased. Which wave property increases?",
  steps:["Pitch = frequency. Loudness = amplitude."],
  answer:"**A — amplitude**",
  trap:"Frequency changes pitch, not loudness."},
 {q:"24",head:"Rarefaction in sound",marks:1,topic:"Sound",
  question:"In a rarefaction, how do pressure P and particle spacing D compare with still air (p, d)?",
  steps:["Rarefaction = particles spread out, so spacing up, pressure down."],
  answer:"**C — P < p and D > d**",
  trap:"Compression is the opposite: spacing down, pressure up."},
 {q:"25",head:"Bar magnet field pattern",marks:1,topic:"Magnetism",
  question:"Which diagram shows the magnetic field around a bar magnet?",
  steps:["Field lines leave N, curve round, enter S; never cross; closest at poles."],
  answer:"**A — lines from N pole curving to S pole**",
  trap:"Arrows point away from N and towards S outside the magnet."},
 {q:"26",head:"Why cranes use electromagnets",marks:1,topic:"Magnetism",
  question:"Why does a scrapyard crane use an electromagnet?",
  steps:["It must pick up and then drop vehicles — switchable magnetism."],
  answer:"**D — electromagnets can be switched on and off**",
  trap:"They only attract magnetic materials, not all metals."},
 {q:"27",head:"Filament lamp I–V graph",marks:1,topic:"Electricity",
  question:"What is the I–V graph of a filament lamp?",
  steps:["As voltage rises the filament heats, resistance rises, so current grows more slowly — curve flattening, through origin, both directions."],
  answer:"**B — S-shaped curve through the origin, flattening at high V**",
  trap:"A straight line is a fixed resistor at constant temperature."},
 {q:"28",head:"Energy in a resistor",marks:1,topic:"Electricity",
  question:"Current I for time t, p.d. V. Equation for energy transferred?",
  steps:["Power = IV, energy = power × time."],
  answer:"**A — E = I × V × t**",
  trap:"E = IV is power, not energy — multiply by time."},
 {q:"29",head:"Parallel resistors",marks:1,topic:"Electricity",
  question:"X and Y in parallel give 24 Ω combined; X = 40 Ω. Find Y.",
  steps:["1/24 = 1/40 + 1/Y, so 1/Y = 1/24 − 1/40 = 1/60."],
  answer:"**C — 60 Ω**",
  trap:"Subtracting resistances (40 − 24 = 16) is the planted wrong method."},
 {q:"30",head:"Overheating extension lead",marks:1,topic:"Electricity safety",
  question:"Which situation may cause an extension lead cable to overheat?",
  steps:["Too many appliances draw too much current through one cable."],
  answer:"**D — multiple appliances connected to one socket**",
  trap:"Low-rated fuses protect; overloading is the danger."},
 {q:"31",head:"Field around a straight wire",marks:1,topic:"Magnetism",
  question:"Current into the page. Which diagram shows the magnetic field pattern and direction?",
  steps:["Right-hand grip rule: thumb into page, fingers curl clockwise. Concentric circles, clockwise arrows."],
  answer:"**A — concentric circles with clockwise field direction**",
  trap:"Current out of the page would be anticlockwise."},
 {q:"32",head:"Electron beam in magnetic field",marks:1,topic:"Magnetism",
  question:"Electron beam perpendicular to uniform magnetic field (N pole above, S below, beam across). Direction of deflection?",
  steps:["Fleming's left-hand rule gives force on positive charge; electrons deflect the opposite way — out of the page here."],
  answer:"**C — out of the page**",
  trap:"Forgetting electrons are negative reverses the answer."},
 {q:"33",head:"Transformer secondary current",marks:1,topic:"Electromagnetism",
  question:"100% efficient transformer, 4500 primary turns, 900 secondary; primary 1.5 A at 240 V. Secondary current?",
  steps:["Vs = 240 × 900/4500 = 48 V. Power in = 240 × 1.5 = 360 W = power out.","Is = 360 ÷ 48."],
  answer:"**B — 7.5 A**",
  trap:"Step-down voltage means step-up current at 100% efficiency."},
 {q:"34",head:"Negatively charged ion diagram",marks:1,topic:"Atomic physics",
  question:"Diagrams of protons, neutrons, electrons. Which is a negatively charged ion?",
  steps:["Negative ion: more electrons than protons."],
  answer:"**A — the diagram with electrons outnumbering protons**",
  trap:"Neutrons do not affect charge — count protons vs electrons only."},
 {q:"35",head:"Deflection between charged plates",marks:1,topic:"Radioactivity",
  question:"α, β, γ beam between plate X (−5000 V, top) and plate Y (+5000 V, bottom). Deflections?",
  steps:["α positive → towards negative X. β negative → towards positive Y. γ uncharged → straight."],
  answer:"**A — α towards X, β towards Y, γ undeflected**",
  trap:"Opposites attract: positive alpha goes to the negative plate."},
 {q:"36",head:"Alpha decay equation",marks:1,topic:"Radioactivity",
  question:"⁸⁶Rn → Po + ⁴₂α, with Po mass number 214. Find radon mass number a and polonium proton number b.",
  steps:["Mass: a = 214 + 4 = 218. Protons: b = 86 − 2 = 84."],
  answer:"**C — a = 218, b = 84**",
  trap:"Alpha emission reduces mass number by 4 and proton number by 2."},
 {q:"37",head:"Half-life with background",marks:1,topic:"Radioactivity",
  question:"Half-life 8.0 days; count rate 200/min, background 20/min. Source count rate after 8.0 days?",
  steps:["Source alone: 200 − 20 = 180. After one half-life: 90."],
  answer:"**B — 90 counts per minute**",
  trap:"Halving 200 to 100 forgets to subtract background first."},
 {q:"38",head:"Lead apron safety",marks:1,topic:"Radioactivity",
  question:"How does a lead apron act as a safety precaution?",
  steps:["Lead absorbs radiation — shielding."],
  answer:"**C — shields by absorbing some radiation**",
  trap:"It does not reflect radiation or change distance/time."},
 {q:"39",head:"Orbital period expression",marks:1,topic:"Astrophysics",
  question:"Correct expression for orbital period of the Moon (orbit radius r, speed v)?",
  steps:["Period = circumference ÷ speed = 2πr/v."],
  answer:"**B — 2πr/v**",
  trap:"Check units: metres ÷ (m/s) = seconds."},
 {q:"40",head:"Light-years to kilometres",marks:1,topic:"Astrophysics",
  question:"Proxima Centauri is 4.3 light-years away. Distance in kilometres?",
  steps:["1 light-year ≈ 9.5 × 10¹² km. Multiply by 4.3."],
  answer:"**B — 4.1 × 10¹³ km**",
  trap:"9.5 × 10¹⁵ is metres per light-year; kilometres is 10¹²."}
 ]
};
};

/* (9-1) equivalents: Cambridge sets the same questions and mark
   schemes for the (9-1) and A*-G versions of these subjects in
   May/June 2026 variant 2 (checked paper by paper: identical apart
   from the syllabus code on the cover), so the (9-1) papers share
   the worked-through cards of their A*-G equivalents. */
[["0980","0580",[2,4]],["0990","0500",[1,2]],["0972","0625",[2,4]],
 ["0971","0620",[2,4]],["0970","0610",[2,4]]].forEach(([code,from,papers])=>{
  SOLVED_LOADERS[code]=function(){
    SOLVED_LOADERS[from]();
    papers.forEach(paper=>{
      SOLVED_DATA[code+"|2026|May/June|"+paper+"|2"]=
        SOLVED_DATA[from+"|2026|May/June|"+paper+"|2"];
    });
  };
});

SOLVED_LOADERS["0973"]=function(){
/* Solved data: Co-ordinated Sciences (9-1) 0973 — own explanations
   from the official mark schemes. */
SOLVED_DATA["0973|2026|May/June|2|2"]={
 duration:"45 minutes",totalMarks:40,
 strategy:[
  "40 questions in 45 minutes — about a minute each. Biology first (1–13), then chemistry (14–27), then physics (28–40): if one science is your weak spot, bank the other two first.",
  "Cover the options and say your answer before looking — then match it. If two options look right, the difference between them is the point being tested.",
  "Calculation questions (16, 29, 30, 31) are free marks: write the formula, substitute, and check the unit before choosing.",
  "Diagram questions: read every label before deciding. The answer is usually in the diagram, not in your memory."
 ],
 cards:[
 {q:"1",head:"Leaves turn to the light",marks:1,topic:"Biology · Characteristics",
  question:"A plant in front of a light source: after 24 hours all leaves face the light. Which characteristics are displayed? 1 growth, 2 movement, 3 sensitivity.",
  steps:["Leaves changing position = movement (2). Detecting the light = sensitivity (3).","No permanent increase in size or dry mass is described, so not growth (1)."],
  answer:"**C — 2 and 3**",
  trap:"Growth needs a permanent increase in size and dry mass — turning towards light is movement, not growth."},
 {q:"2",head:"Most flaccid cell",marks:1,topic:"Biology · Cells",
  question:"Diagrams of plant cells. Which cell is most flaccid?",
  steps:["Flaccid = water has left, vacuole shrinks, cell membrane pulls away from the cell wall.","Pick the cell where the membrane is pulled furthest from the wall."],
  answer:"**A — the cell with the membrane pulled furthest from the cell wall**",
  trap:"Turgid is the opposite: vacuole full, membrane pressed hard against the wall."},
 {q:"3",head:"Made from glucose",marks:1,topic:"Biology · Biological molecules",
  question:"Which molecule is made from glucose? A amylase, B fat, C glycogen, D protein.",
  steps:["Glycogen is the storage carbohydrate built by joining many glucose molecules."],
  answer:"**C — glycogen**",
  trap:"Amylase and proteins are built from amino acids; fats from fatty acids and glycerol."},
 {q:"4",head:"Enzymes at high temperature",marks:1,topic:"Biology · Enzymes",
  question:"Which statement explains why enzyme activity stops at high temperatures?",
  steps:["Heat denatures the enzyme: the active site changes shape.","The substrate no longer fits, so no enzyme–substrate complexes form."],
  answer:"**B — the active site changes shape so the substrate cannot fit**",
  trap:"It is the substrate that cannot fit, not the product — and molecules move faster, not slower, when heated."},
 {q:"5",head:"Light intensity and photosynthesis",marks:1,topic:"Biology · Photosynthesis",
  question:"Which graph shows the effect of increasing light intensity on the rate of photosynthesis?",
  steps:["Rate rises with light intensity at first.","Then another factor (CO₂ or temperature) limits it, so the graph levels off."],
  answer:"**D — rises, then levels off (plateau)**",
  trap:"A straight line that never levels off ignores limiting factors."},
 {q:"6",head:"Starch, amylase and tubing",marks:1,topic:"Biology · Digestion",
  question:"Partially permeable tubing with starch and amylase in pure water at 37 °C. After 30 minutes both tubing and beaker contain reducing sugar. Why?",
  steps:["Amylase digests starch into glucose — a chemical breakdown.","Glucose is small and soluble, so it diffuses out through the tubing into the water."],
  answer:"**D — starch chemically broken down into soluble glucose**",
  trap:"Digestion is chemical, not physical, and glucose is soluble — that is why it escapes the tubing."},
 {q:"7",head:"Leaf structure Y",marks:1,topic:"Biology · Plant transport",
  question:"Light micrograph of a leaf cross-section. What is structure Y and what does it contain?",
  steps:["Y is in the vascular bundle: the large hollow vessels are xylem.","Xylem carries water (and mineral ions) up from the roots."],
  answer:"**D — xylem containing water**",
  trap:"Phloem carries sucrose; xylem carries water. Do not swap them."},
 {q:"8",head:"Capillary walls",marks:1,topic:"Biology · Circulation",
  question:"Which statement about capillaries is correct?",
  steps:["Capillary walls are one cell thick.","That gives a short diffusion distance for exchange with tissues."],
  answer:"**B — walls one cell thick, short diffusion distance**",
  trap:"Valves are in veins; muscle in artery walls; arteries connect the heart to capillaries, not capillaries to the heart."},
 {q:"9",head:"Why antibodies are specific",marks:1,topic:"Biology · Disease and immunity",
  question:"Which statement describes why antibodies are specific?",
  steps:["Each antibody has a shape complementary to one antigen.","It binds only that antigen, like a lock and key."],
  answer:"**A — part of the antibody is complementary in shape to the antigen**",
  trap:"Antibodies do not have active sites — that is enzymes."},
 {q:"10",head:"Pollen division stages",marks:1,topic:"Biology · Reproduction",
  question:"Pollen production: diploid nucleus → P → haploid nucleus → Q → two identical haploid nuclei. Identify P and Q.",
  steps:["Diploid to haploid = meiosis (P).","Haploid copying itself into two identical haploid nuclei = mitosis (Q)."],
  answer:"**B — P meiosis, Q mitosis**",
  trap:"Mitosis keeps the chromosome number the same; only meiosis halves it."},
 {q:"11",head:"Antibiotic resistance",marks:1,topic:"Biology · Disease and immunity",
  question:"Why does overuse of antibiotics increase the risk of resistant bacteria developing?",
  steps:["Antibiotics kill non-resistant bacteria.","Resistant ones survive with less competition, reproduce, and pass on resistance."],
  answer:"**D — non-resistant bacteria are killed, reducing competition for resistant bacteria**",
  trap:"Antibiotics do not cause the mutation or make bacteria immune — they select the resistant ones already there."},
 {q:"12",head:"CO₂ rising in a bottle garden",marks:1,topic:"Biology · Ecosystems",
  question:"Sealed bottle garden: after two weeks CO₂ concentration increases. Causes? 1 decomposition, 2 photosynthesis, 3 respiration.",
  steps:["Decomposition and respiration release CO₂.","Photosynthesis removes CO₂, so it cannot cause the increase."],
  answer:"**B — 1 and 3**",
  trap:"Photosynthesis takes CO₂ in — it lowers the concentration."},
 {q:"13",head:"Conserving the pangolin",marks:1,topic:"Biology · Ecosystems",
  question:"Which row shows methods to help conserve the Sunda pangolin: captive breeding, education, protecting habitat?",
  steps:["All three methods help: breed in captivity, teach people, protect the habitat."],
  answer:"**A — all three ticked**",
  trap:"Conservation is not one method — the row with every method ticked wins."},
 {q:"14",head:"Ionic compound pair",marks:1,topic:"Chemistry · Bonding",
  question:"Which elements react to form an ionic compound?",
  steps:["Ionic = metal + non-metal, electrons transferred.","Potassium is a metal, fluorine a non-metal."],
  answer:"**B — fluorine and potassium**",
  trap:"Carbon/hydrogen, chlorine/hydrogen and hydrogen/nitrogen are all non-metal pairs — covalent."},
 {q:"15",head:"Diamond cutting tools",marks:1,topic:"Chemistry · Bonding",
  question:"Which statement explains why diamonds are used to make cutting tools?",
  steps:["Cutting needs hardness.","Diamond's carbon atoms are held by strong covalent bonds in a giant structure."],
  answer:"**D — carbon atoms held together by strong covalent bonds**",
  trap:"Layers that slide is graphite — soft, the opposite of diamond. 'Giant covalent' alone does not say why it is hard."},
 {q:"16",head:"Most molecules",marks:1,topic:"Chemistry · Moles",
  question:"Which sample contains the most molecules? A 2 g H₂, B 48 g O₂, C 56 g N₂, D 64 g SO₂.",
  steps:["Moles = mass ÷ Mr: A 2÷2=1, B 48÷32=1.5, C 56÷28=2, D 64÷64=1."],
  answer:"**C — 56 g of nitrogen (2 mol)**",
  trap:"Heaviest sample is not most molecules — divide by Mr first."},
 {q:"17",head:"Cathode half-equation",marks:1,topic:"Chemistry · Electrolysis",
  question:"Aqueous copper(II) sulfate electrolysed with graphite electrodes. Ionic half-equation at the cathode?",
  steps:["Cathode is negative, so positive Cu²⁺ ions go there and gain electrons (reduction)."],
  answer:"**D — Cu²⁺(aq) + 2e⁻ → Cu(s)**",
  trap:"C is the reverse reaction; A and B are for solutions without a reactive metal ion / at the anode."},
 {q:"18",head:"Catalyst and energy diagram",marks:1,topic:"Chemistry · Energetics",
  question:"Reaction pathway diagram with labels 1–4. What does a catalyst do to the energy change?",
  steps:["A catalyst lowers the activation energy — the hump labelled 1.","Overall energy change (reactants to products) stays the same."],
  answer:"**A — decreases the energy change labelled 1**",
  trap:"Catalysts do not change ΔH, only the activation energy."},
 {q:"19",head:"Physical change",marks:1,topic:"Chemistry · Particles",
  question:"Which process is a physical change?",
  steps:["Physical = no new substance; particles just separate or rearrange state."],
  answer:"**C — molecules of a substance separate from each other**",
  trap:"Joining molecules, polymerisation and decomposition all make new substances — chemical changes."},
 {q:"20",head:"Half the acid, excess carbonate",marks:1,topic:"Chemistry · Rates",
  question:"50 cm³ dilute HCl + excess sodium carbonate. Repeated with 25 cm³ of the same acid. Compare rate and gas volume.",
  steps:["Same concentration, so same initial rate.","Half the acid (limiting reactant) makes half the CO₂."],
  answer:"**A — same initial rate, lower volume of gas**",
  trap:"Rate depends on concentration, not volume; total gas depends on moles of limiting reactant."},
 {q:"21",head:"Preparing salts",marks:1,topic:"Chemistry · Salts",
  question:"Which statement about preparing and purifying salts is correct?",
  steps:["Crystallisation: cool a hot saturated solution and pure crystals form."],
  answer:"**A — crystals form when a hot saturated solution is cooled**",
  trap:"Heating to dryness destroys hydrated crystals; excess oxide must be filtered off, and fractional distillation separates liquids."},
 {q:"22",head:"Group I trends",marks:1,topic:"Chemistry · Periodic Table",
  question:"How do melting point and density change going down Group I?",
  steps:["Group I metals get softer and lower-melting down the group.","Density increases down the group."],
  answer:"**B — melting point decreases, density increases**",
  trap:"Group I is the opposite of most groups for melting point."},
 {q:"23",head:"Halogen displacement",marks:1,topic:"Chemistry · Periodic Table",
  question:"Which statement about the halogens is correct?",
  steps:["A more reactive halogen displaces a less reactive one from its salt.","Bromine is above iodine, so bromine displaces iodine from sodium iodide."],
  answer:"**B — iodine is produced when bromine is added to sodium iodide**",
  trap:"Reactivity decreases down Group VII — iodine cannot displace chlorine."},
 {q:"24",head:"Blast furnace reduction",marks:1,topic:"Chemistry · Metals",
  question:"Hematite (iron oxide) is added to a blast furnace. Which change happens?",
  steps:["Hematite is iron(III) oxide, Fe₂O₃.","Carbon monoxide reduces it to iron."],
  answer:"**C — Fe₂O₃ is reduced to Fe**",
  trap:"The oxide in hematite is Fe₂O₃, not FeO."},
 {q:"25",head:"Test for water",marks:1,topic:"Chemistry · Analysis",
  question:"Which row shows a chemical test for water?",
  steps:["Anhydrous copper(II) sulfate is white and turns blue with water."],
  answer:"**D — anhydrous copper(II) sulfate, white to blue**",
  trap:"Cobalt(II) chloride goes blue to pink with water — the reverse of option A."},
 {q:"26",head:"Burning ethanol completely",marks:1,topic:"Chemistry · Organic",
  question:"What are the products of complete combustion of ethanol?",
  steps:["Complete combustion of any hydrocarbon/alcohol: carbon dioxide + water only."],
  answer:"**C — carbon dioxide + water**",
  trap:"Carbon monoxide means incomplete combustion."},
 {q:"27",head:"Chromatography results",marks:1,topic:"Chemistry · Analysis",
  question:"Chromatogram of substances U, V, W, X, Y. Which statement is correct?",
  steps:["Count spots: a pure substance gives one spot, a mixture gives more.","W has two spots matching U and Y, so W is a mixture of U and Y."],
  answer:"**D — W is a mixture of U and Y**",
  trap:"Same height spot = same substance; two spots = mixture."},
 {q:"28",head:"Free-fall speed–time graph",marks:1,topic:"Physics · Motion",
  question:"Which speed–time graph shows free fall with no air resistance?",
  steps:["No air resistance: constant acceleration g.","Speed–time graph is a straight line through the origin."],
  answer:"**D — straight line through the origin, speed increasing steadily**",
  trap:"A curve levelling off means air resistance and terminal velocity."},
 {q:"29",head:"Mass from displacement",marks:1,topic:"Physics · Density",
  question:"Copper piece volume measured by displacement; density 8.9 g/cm³. What is its mass?",
  steps:["Volume = rise in water level = 16 cm³.","Mass = density × volume = 8.9 × 16 ≈ 142 g."],
  answer:"**D — 142 g**",
  trap:"Volume is the difference between the two readings, not the final reading."},
 {q:"30",head:"Spring load–extension",marks:1,topic:"Physics · Forces",
  question:"Spring unstretched length 4.0 cm; with object it stretches to 9.0 cm. Load–extension graph given. Weight of object?",
  steps:["Extension = 9.0 − 4.0 = 5.0 cm.","Read the graph at 5 cm extension: load = 2.0 N."],
  answer:"**B — 2.0 N**",
  trap:"Use extension (5 cm), not total length (9 cm), on the graph."},
 {q:"31",head:"Pressure scaling",marks:1,topic:"Physics · Pressure",
  question:"Force F on area A gives pressure p. Pressure from force 2.0F on area 0.50A?",
  steps:["p = F/A. New p = 2F ÷ 0.5A = 4F/A."],
  answer:"**D — 4.0p**",
  trap:"Double force and half area multiply together: ×2 ×2 = ×4."},
 {q:"32",head:"Compressing a gas",marks:1,topic:"Physics · Particle model",
  question:"Fixed mass of gas at constant temperature is compressed. Why does pressure change?",
  steps:["Same temperature = same particle speed.","Smaller volume = particles hit walls more frequently, so pressure rises."],
  answer:"**D — particles collide with the walls more frequently**",
  trap:"Speed does not change at constant temperature — frequency of collisions does."},
 {q:"33",head:"Conduction in metals",marks:1,topic:"Physics · Thermal",
  question:"Thermal energy transferred through a solid metal by conduction. How do atoms and delocalised electrons behave?",
  steps:["Atoms vibrate about fixed positions, passing vibrations on.","Delocalised electrons move throughout the metal carrying energy fast."],
  answer:"**C — atoms vibrate about fixed positions; electrons move throughout**",
  trap:"Atoms in a solid never move throughout — that is liquids and gases."},
 {q:"34",head:"Wave into a new medium",marks:1,topic:"Physics · Waves",
  question:"Wave passes from medium 1 to medium 2 and bends as shown. What happens to frequency and wavelength?",
  steps:["Frequency never changes at a boundary.","The wave bends away from the normal, so it speeds up and wavelength increases."],
  answer:"**D — frequency no change, wavelength increases**",
  trap:"Frequency is set by the source; only speed and wavelength change."},
 {q:"35",head:"Greatest diffraction",marks:1,topic:"Physics · Waves",
  question:"Water wave diffracted through a gap: wavelength λ, gap width w. Which values give greatest diffraction?",
  steps:["Diffraction is greatest when gap width is about equal to wavelength.","λ = 2.0 cm, w = 2.0 cm gives ratio 1."],
  answer:"**C — λ 2.0 cm, w 2.0 cm**",
  trap:"Bigger gap than wavelength lets the wave through with little spreading."},
 {q:"36",head:"Total internal reflection",marks:1,topic:"Physics · Light",
  question:"Ray inside a glass block surrounded by vacuum is totally reflected. Why?",
  steps:["Total internal reflection happens when angle of incidence exceeds the critical angle.","Angle i is the angle of incidence, measured from the normal."],
  answer:"**B — angle i is greater than the critical angle**",
  trap:"Angles are measured from the normal, not from the surface — check which label is which."},
 {q:"37",head:"Induced magnetism",marks:1,topic:"Physics · Magnetism",
  question:"Unmagnetised iron bar placed near the S pole of a permanent magnet. What happens?",
  steps:["The near end of the bar is induced to be the opposite pole: N.","Opposite poles attract."],
  answer:"**A — near end N, far end S, attraction**",
  trap:"Induced magnetism always causes attraction, never repulsion."},
 {q:"38",head:"Transformer secondary coil",marks:1,topic:"Physics · Electromagnetism",
  question:"Diagram of a step-down transformer with parts labelled A–D. Which part is the secondary coil?",
  steps:["Step-down: secondary coil has fewer turns than the primary.","Label D is the coil with fewer turns on the output side."],
  answer:"**D — the coil with fewer turns**",
  trap:"Step-down means fewer secondary turns; the core is not a coil at all."},
 {q:"39",head:"Storing a gamma source",marks:1,topic:"Physics · Radioactivity",
  question:"Gamma source stored in a box with a lid. Which feature is needed for safe storage?",
  steps:["Gamma is penetrating; lead absorbs it."],
  answer:"**B — the box is lined with lead**",
  trap:"Earthing, copper and wood do not shield gamma radiation."},
 {q:"40",head:"Minor planet",marks:1,topic:"Physics · Astrophysics",
  question:"Which object that orbits the Sun is a minor planet?",
  steps:["Mercury, Neptune and Uranus are planets.","Pluto is classified as a dwarf/minor planet."],
  answer:"**C — Pluto**",
  trap:"Pluto was reclassified — it is not one of the eight planets."}
 ]
};
SOLVED_DATA["0973|2026|May/June|4|2"]={
 duration:"2 hours",totalMarks:120,
 strategy:[
  "120 marks in 2 hours — a minute a mark. Biology Q1–4, chemistry Q5–8, physics Q9–12: start with your strongest science and bank those marks.",
  "One point per mark: if a part is [3], write three separate short points. Long sentences waste time and hide marks.",
  "Calculation parts: formula, substitution, answer with unit. That order earns method marks even if arithmetic slips.",
  "Diagram and table questions carry their answers in the figure — read every label before writing.",
  "g = 9.8 m/s² is given on the cover. Convert minutes to seconds and cm to m before substituting."
 ],
 cards:[
 {q:"1(a)",head:"Guard cell",marks:1,topic:"Biology · Leaves",
  question:"Figure 1.1 shows cells in part of a leaf. Name the cell labelled C.",
  steps:["C is one of the pair of cells around a stoma (pore)."],
  answer:"**Guard cell**",
  trap:"Not 'stomata' — stomata are the pores; guard cells open and close them."},
 {q:"1(b)",head:"Photosynthetic pigment",marks:1,topic:"Biology · Leaves",
  question:"Name the pigment found in the part labelled A (chloroplast).",
  steps:["A is a chloroplast; the green pigment inside absorbs light."],
  answer:"**Chlorophyll**",
  trap:"Chloroplast is the structure; chlorophyll is the pigment."},
 {q:"1(c)",head:"Leaf layers D and E",marks:4,topic:"Biology · Leaves",
  question:"Describe how layers D (spongy mesophyll) and E (palisade mesophyll) adapt the leaf for photosynthesis.",
  steps:["D: many air spaces, so gases diffuse efficiently to cells.","E: tightly packed cells with many chloroplasts near the surface, absorbing more light."],
  answer:"• D has **many air spaces**\n• for **efficient diffusion of gases** to the cells\n• E has **tightly packed cells with many chloroplasts**, near the leaf surface\n• to **absorb more light** for photosynthesis",
  trap:"Two marks per layer: structure + how it helps. Naming the layer alone earns nothing."},
 {q:"1(d)(i)",head:"Test for carbon dioxide",marks:1,topic:"Biology · Gas exchange",
  question:"State the test for carbon dioxide.",
  steps:["Bubble the gas through limewater."],
  answer:"**Limewater turns cloudy** (milky) with carbon dioxide.",
  trap:"Hydrogencarbonate indicator also works, but limewater is the one to memorise."},
 {q:"1(d)(ii)",head:"CO₂ concentrations compared",marks:2,topic:"Biology · Gas exchange",
  question:"Predict CO₂ concentration vs atmospheric air: leaf air spaces at night, leaf air spaces in day, inspired air, expired air.",
  steps:["Night: respiration only, CO₂ builds up — higher. Day: photosynthesis uses CO₂ — lower.","Inspired air = atmospheric — same. Expired air has extra CO₂ from respiration — higher."],
  answer:"• Leaf air spaces at night: **higher**\n• Leaf air spaces in the day: **lower**\n• Inspired air: **same**\n• Expired air: **higher**",
  trap:"In the day photosynthesis beats respiration, so leaf CO₂ falls below atmospheric."},
 {q:"1(e)",head:"Stomatal density calculation",marks:2,topic:"Biology · Leaves",
  question:"10 stomata in a circle of diameter 0.45 mm. Calculate density per mm² to nearest whole number.",
  steps:["Radius = 0.225 mm. Area = πr² = 3.14 × 0.225² = 0.159 mm².","Density = 10 ÷ 0.159."],
  answer:"Area = **0.159 mm²**; density = 10 ÷ 0.159 ≈ **63 stomata per mm²**",
  trap:"Halve the diameter first — using 0.45 as radius quarters your answer."},
 {q:"2(a)",head:"Hormone A",marks:1,topic:"Biology · Homeostasis",
  question:"Figure 2.1: high blood glucose → hormone A released → glucose taken into cells. Identify hormone A.",
  steps:["The hormone that lowers blood glucose is insulin."],
  answer:"**Insulin**",
  trap:"Glucagon does the opposite — it raises blood glucose."},
 {q:"2(b)",head:"Glucose storage",marks:2,topic:"Biology · Homeostasis",
  question:"Complete: glucose is stored as … in the … (choose from cellulose, glycogen, kidney, liver, starch, stomach, sucrose).",
  steps:["Animals store glucose as glycogen, mainly in the liver."],
  answer:"Glucose is stored as **glycogen** in the **liver**.",
  trap:"Starch and cellulose are plant carbohydrates."},
 {q:"2(c)",head:"Where glucagon is made",marks:1,topic:"Biology · Homeostasis",
  question:"Name the organ that secretes glucagon.",
  steps:["Both insulin and glucagon come from the pancreas."],
  answer:"**Pancreas**",
  trap:"The liver stores glycogen but does not secrete glucagon."},
 {q:"2(d)",head:"Negative feedback control",marks:3,topic:"Biology · Homeostasis",
  question:"Use Figure 2.1 to describe how negative feedback controls blood glucose concentration.",
  steps:["Too high → insulin released → glucose stored, level falls.","Too low → glucagon released → glycogen converted to glucose, level rises.","Both return glucose to the set point."],
  answer:"• When blood glucose is **too high, insulin is released**, causing glucose to be converted to glycogen so concentration **decreases**\n• When blood glucose is **too low, glucagon is released**, causing glycogen to be converted to glucose so concentration **increases**\n• This returns blood glucose to its **set point / optimum**",
  trap:"Describe both directions — one direction only earns part of the marks."},
 {q:"3(a)",head:"Selective breeding chickens",marks:4,topic:"Biology · Inheritance",
  question:"Table 3.1: A 24 eggs/month, 60 g, 2.4 kg; B 27, 59 g, 2.7 kg; C 23, 49 g, 3.1 kg; D 25, 72 g, 2.4 kg. Breed chickens laying more, heavier eggs. Which types, and how?",
  steps:["Most eggs: B (27/month). Heaviest eggs: D (72 g).","Select, breed, select offspring, repeat for generations."],
  answer:"Types **B and D**.\n• **Select** chickens with the desired features (many eggs, heavy eggs)\n• **Breed** the selected chickens together\n• **Select offspring** showing the desired features and breed them\n• **Repeat for many generations**",
  trap:"Pick from the table data, not chicken mass — C is heaviest but lays few, light eggs."},
 {q:"3(b)",head:"Antibiotics only for chicken Z",marks:2,topic:"Biology · Disease and immunity",
  question:"Chickens: W no pathogen, X viral, Y none, Z bacterial. Why give antibiotics only to Z?",
  steps:["Antibiotics kill bacteria only — useless against viruses and no infection.","Unnecessary use drives antibiotic resistance."],
  answer:"• Antibiotics **only kill bacteria**, so only Z (bacterial infection) benefits\n• Unnecessary antibiotic use can lead to **antibiotic resistance** developing",
  trap:"Antibiotics do nothing to viruses — chicken X needs a different treatment."},
 {q:"3(c)(i)",head:"Bacterial structures",marks:2,topic:"Biology · Cells",
  question:"Link each structure to its function: cell wall, plasmid, ribosome — contains extra genes, maintains shape, site of protein synthesis.",
  steps:["Plasmid = extra genes. Cell wall = shape. Ribosome = protein synthesis."],
  answer:"• Cell wall → **maintains shape of the cell**\n• Plasmid → **contains extra genes**\n• Ribosome → **site of protein synthesis**",
  trap:"Extra lines lose marks — draw exactly three lines."},
 {q:"3(c)(ii)",head:"Decomposition in the carbon cycle",marks:3,topic:"Biology · Ecosystems",
  question:"Figure 3.1 carbon cycle: bacteria are involved in process A (dead organisms → atmosphere). Name A and explain why it matters in food chains.",
  steps:["Process A is decomposition.","It releases CO₂ and nutrients trapped in dead matter, for photosynthesis by producers."],
  answer:"Name: **decomposition**.\n• Bacteria/decomposers **release carbon dioxide and nutrients** trapped in dead organisms\n• These are used for **photosynthesis by producers**, transferring carbon through food chains",
  trap:"Not respiration — the process breaking down dead matter is decomposition."},
 {q:"4(a)",head:"Sexual reproduction sentences",marks:3,topic:"Biology · Reproduction",
  question:"Complete: fertilisation is fusion of the … of two gametes to form a …; gametes have 23 chromosomes so they are …",
  steps:["Nuclei fuse; the diploid cell formed is a zygote; half chromosome number = haploid."],
  answer:"Fusion of the **nuclei** of two gametes to form a **zygote**; gametes are **haploid**.",
  trap:"Not embryo (later stage) and not chromosomes — nuclei fuse."},
 {q:"4(b)(i)",head:"Egg cell adaptations",marks:2,topic:"Biology · Reproduction",
  question:"Explain how a human egg cell is adapted for its function.",
  steps:["Energy stores in cytoplasm for the early embryo.","Jelly coat changes after fertilisation so only one sperm enters."],
  answer:"• **Energy/nutrient stores** in the cytoplasm for the developing embryo\n• **Jelly coat that changes after fertilisation**, allowing only one sperm to enter",
  trap:"Egg cells have no cell wall — do not write that."},
 {q:"4(b)(ii)",head:"Male vs female gametes",marks:3,topic:"Biology · Reproduction",
  question:"Table 4.1: male gamete 0.05 mm, 100 million per event; female 0.1 mm, 1 per event. Describe three differences using table and knowledge.",
  steps:["Size and number from the table.","Plus one knowledge point: motility, acrosome, flagellum, mitochondria, jelly coat, energy store, X/Y."],
  answer:"• Female gametes are **bigger** than male gametes\n• **Many more male gametes** are produced than female gametes\n• Male gametes are **motile** (have a flagellum and acrosome); female gametes have a **jelly coat and energy store**",
  trap:"Copying numbers from the table earns nothing — state the difference in words."},
 {q:"4(c)(i)",head:"Asexual reproduction defined",marks:2,topic:"Biology · Reproduction",
  question:"Describe asexual reproduction.",
  steps:["One parent, genetically identical offspring."],
  answer:"Asexual reproduction produces **genetically identical offspring** from **one parent**.",
  trap:"No fusion of gametes — that is sexual reproduction."},
 {q:"4(c)(ii)",head:"Disadvantage of asexual reproduction",marks:1,topic:"Biology · Reproduction",
  question:"Explain one disadvantage of asexual reproduction to a wild population.",
  steps:["No genetic variation means no adaptation if environment changes or disease strikes."],
  answer:"**No genetic variation**, so the population may be **unable to adapt** to environmental change (e.g. one disease could wipe out all of them).",
  trap:"Link variation to survival — 'they are all the same' alone is not enough."},
 {q:"5(a)",head:"Solid nitrogen particles",marks:2,topic:"Chemistry · Particles",
  question:"Describe arrangement and movement of molecules in solid nitrogen.",
  steps:["Solid: regular, close together. Movement: vibrate about fixed positions."],
  answer:"• Arrangement: **regular / close together** (lattice)\n• Movement: **vibrate** about fixed positions",
  trap:"Never 'don't move' — solid particles vibrate."},
 {q:"5(b)",head:"Hydrogen diffuses faster",marks:2,topic:"Chemistry · Particles",
  question:"Relative rate of diffusion of hydrogen is greater than nitrogen. Explain why.",
  steps:["Hydrogen has smaller Mr / less mass.","So its molecules move faster at the same temperature."],
  answer:"• Hydrogen has a **smaller relative molecular mass** than nitrogen\n• So hydrogen molecules **move faster** and diffuse more quickly",
  trap:"Say smaller Mr, not just 'lighter'."},
 {q:"5(c)",head:"Oxygen in air",marks:1,topic:"Chemistry · Air",
  question:"Clean dry air is about 78% nitrogen. State percentage of oxygen.",
  steps:["Memorised composition of air."],
  answer:"**21%**",
  trap:"The remaining ~1% is argon and other gases, not oxygen."},
 {q:"5(d)(i)",head:"Oxides of nitrogen in engines",marks:1,topic:"Chemistry · Air",
  question:"Describe how oxides of nitrogen form in car engines.",
  steps:["High temperature makes nitrogen and oxygen from air react."],
  answer:"**Nitrogen and oxygen from the air react** at the **high temperatures** in the engine.",
  trap:"The nitrogen comes from air, not from the fuel."},
 {q:"5(d)(ii)",head:"Catalytic converter equation",marks:2,topic:"Chemistry · Air",
  question:"Complete: 2CO + … → … + … for the catalytic converter reaction.",
  steps:["CO reduces NO to N₂, itself oxidised to CO₂. Balance: 2CO + 2NO → 2CO₂ + N₂."],
  answer:"**2CO + 2NO → 2CO₂ + N₂**",
  trap:"One mark for formulae, one for balancing — check atoms both sides."},
 {q:"5(e)",head:"Dot-and-cross N₂",marks:2,topic:"Chemistry · Bonding",
  question:"Complete dot-and-cross diagram for nitrogen, N₂, outer-shell electrons only.",
  steps:["Each N has 5 outer electrons; they share three pairs (triple bond).","Each atom ends with 8 outer electrons: 3 shared pairs + 1 lone pair."],
  answer:"Draw **three shared pairs** of electrons between the two N atoms (triple bond), with **one lone pair** on each nitrogen — 8 outer electrons around each atom.",
  trap:"Single or double bond loses marks — nitrogen needs a triple bond for full shells."},
 {q:"6(a)",head:"Copper vs potassium",marks:2,topic:"Chemistry · Periodic Table",
  question:"Tick two correct differences: copper lower melting point / softer / more dense / less reactive / less strong than potassium.",
  steps:["Transition metals: dense, unreactive, hard, high melting point vs Group I."],
  answer:"Tick: **copper is more dense** and **copper is less reactive**.",
  trap:"Tick exactly two — extra ticks cancel marks."},
 {q:"6(b)",head:"Why neon is unreactive",marks:2,topic:"Chemistry · Periodic Table",
  question:"Neon atomic number 10. Explain why neon does not form compounds, using electrons.",
  steps:["Configuration 2.8 — full outer shell.","No need to lose, gain or share electrons."],
  answer:"• Neon atoms have a **full outer shell** of electrons (2.8)\n• So they do **not need to lose, gain or share electrons**",
  trap:"'It is in Group 8' alone earns nothing — talk about electrons."},
 {q:"6(c)",head:"Where is element X?",marks:1,topic:"Chemistry · Periodic Table",
  question:"Element X: blue-grey solid, does not conduct electricity, forms acidic oxide. Which section A/B/C/D of the Periodic Table outline?",
  steps:["Non-conductor + acidic oxide = non-metal.","Non-metals are on the right-hand side, section C."],
  answer:"**C** (right-hand non-metal section)",
  trap:"Acidic oxide and no conduction rule out metals and noble gases."},
 {q:"6(d)",head:"Magnesium electronic configuration",marks:1,topic:"Chemistry · Atoms",
  question:"Magnesium atom: atomic number 12, mass number 24. Complete diagram of electronic configuration.",
  steps:["12 electrons fill shells 2, then 8, then 2."],
  answer:"**2.8.2** — 2 electrons in first shell, 8 in second, 2 in outer shell.",
  trap:"Mass number is a distractor — electrons = atomic number for a neutral atom."},
 {q:"6(e)",head:"Why magnesium is malleable",marks:1,topic:"Chemistry · Bonding",
  question:"Describe how structure and bonding of magnesium makes it malleable.",
  steps:["Layers of ions slide over each other without breaking metallic bonds."],
  answer:"**Layers of ions slide over each other easily** when a force is applied.",
  trap:"Say ions/atoms, never molecules, for a metal."},
 {q:"6(f)(i)",head:"Bonding in MgO",marks:1,topic:"Chemistry · Bonding",
  question:"State type of bonding in magnesium oxide.",
  steps:["Metal + non-metal = ionic."],
  answer:"**Ionic**",
  trap:"Magnesium oxide is not covalent — electrons are transferred."},
 {q:"6(f)(ii)",head:"Mg and O bonding in electrons",marks:3,topic:"Chemistry · Bonding",
  question:"Describe what happens when a magnesium atom bonds with an oxygen atom, using electrons.",
  steps:["Mg loses 2 electrons; O gains 2 electrons.","Forms Mg²⁺ and O²⁻; opposite charges attract."],
  answer:"• Magnesium atom **loses two electrons**\n• Oxygen atom **gains two electrons**\n• Forming **Mg²⁺ and O²⁻ ions** that **attract** each other",
  trap:"State two electrons — 'loses electrons' without the number loses a mark."},
 {q:"7(a)",head:"State symbol for sulfur",marks:1,topic:"Chemistry · Rates",
  question:"Complete state symbol: Na₂S₂O₃(aq) + 2HCl(aq) → 2NaCl(aq) + H₂O(l) + SO₂(g) + S(…)",
  steps:["Sulfur forms a yellow solid precipitate — that is what makes the mixture cloudy."],
  answer:"S**(s)**",
  trap:"The solid sulfur is the whole point of the disappearing-cross experiment."},
 {q:"7(b)(i)",head:"Fastest concentration",marks:1,topic:"Chemistry · Rates",
  question:"Times for cross to disappear: A 42 s, B 71 s, C 124 s, D 63 s. Which concentration gave fastest reaction?",
  steps:["Shortest time = fastest rate."],
  answer:"**A** (42 s)",
  trap:"Shortest time, not longest, is fastest."},
 {q:"7(b)(ii)",head:"Least concentrated solution",marks:2,topic:"Chemistry · Rates",
  question:"Identify least concentrated solution and explain.",
  steps:["Longest time = slowest reaction = lowest concentration."],
  answer:"**C** — it took the **longest time** (124 s), so the reaction was slowest, meaning lowest concentration.",
  trap:"Explain with time/rate, not just the letter."},
 {q:"7(c)",head:"Why distilled water",marks:1,topic:"Chemistry · Rates",
  question:"Explain why distilled water is used to dilute, rather than tap water.",
  steps:["Tap water contains impurities that could affect the reaction."],
  answer:"Distilled water **contains fewer impurities** (is pure), so nothing else affects the rate.",
  trap:"Answer about distilled water's purity, not dirt."},
 {q:"7(d)(i)",head:"Time at 40 °C prediction",marks:1,topic:"Chemistry · Rates",
  question:"Concentration C repeated at 40 °C instead of 25 °C. Suggest time for cross to disappear.",
  steps:["Higher temperature = faster reaction = less than 124 s."],
  answer:"Any time **less than 124 s** (e.g. about 60 s).",
  trap:"Must be below 124 s — heating always speeds this reaction up."},
 {q:"7(d)(ii)",head:"Collision theory explanation",marks:3,topic:"Chemistry · Rates",
  question:"Explain using collision theory why the time is shorter at 40 °C.",
  steps:["Particles have more kinetic energy, move faster.","More particles have activation energy; collisions more frequent and more successful."],
  answer:"• Molecules have **higher average kinetic energy** and move faster\n• **More molecules have activation energy**\n• **Frequency of successful collisions is higher**, so reaction is faster",
  trap:"'More collisions' alone is not enough — say more frequent / per second, and successful."},
 {q:"7(e)",head:"Sulfur dioxide pollution",marks:2,topic:"Chemistry · Air",
  question:"Complete: sulfur dioxide is produced from the … of fossil fuels which contain … compounds.",
  steps:["Burning sulfur-containing fuels releases SO₂."],
  answer:"From the **combustion** (burning) of fossil fuels containing **sulfur** compounds.",
  trap:"Sulfur, not sulfuric — name the element in the fuel."},
 {q:"8(a)(i)",head:"Reactant A making ethanol",marks:1,topic:"Chemistry · Organic",
  question:"Figure 8.1: ethene + reactant A with acid catalyst → ethanol. Name reactant A.",
  steps:["Ethene + steam → ethanol (hydration)."],
  answer:"**Steam** (water vapour)",
  trap:"Hydration adds water across the double bond."},
 {q:"8(a)(ii)",head:"Drawing poly(ethene)",marks:2,topic:"Chemistry · Organic",
  question:"Draw structure of poly(ethene) in the box.",
  steps:["Double bond opens; repeating –CH₂–CH₂– unit with continuation bonds.","Brackets with n, or several units joined."],
  answer:"Draw repeating unit **–[CH₂–CH₂]ₙ–** with **single bond** between carbons, two H on each carbon, and **continuation bonds** through the brackets.",
  trap:"Any C=C double bond in the polymer loses marks — addition polymerisation removes it."},
 {q:"8(a)(iii)",head:"Bromine test colour change",marks:1,topic:"Chemistry · Organic",
  question:"State colour change when orange aqueous bromine is added to ethene.",
  steps:["Bromine adds across C=C; orange colour disappears."],
  answer:"**Orange to colourless** (decolourised)",
  trap:"Say colourless, not clear or transparent."},
 {q:"8(b)",head:"Ethane combustion equation",marks:2,topic:"Chemistry · Organic",
  question:"Write balanced symbol equation for complete combustion of ethane, C₂H₆.",
  steps:["C₂H₆ + O₂ → CO₂ + H₂O. Balance C, then H, then O: 2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O."],
  answer:"**2C₂H₆ + 7O₂ → 4CO₂ + 6H₂O**",
  trap:"Balance with big numbers in front, never change formulae."},
 {q:"8(c)(i)",head:"Fraction chain length trend",marks:1,topic:"Chemistry · Organic",
  question:"Describe how chain length of fractions changes from bottom to top of fractionating column.",
  steps:["Short chains boil low and rise to top; long chains stay at bottom."],
  answer:"Chain length **decreases** from bottom to top (shorter molecules at the top).",
  trap:"Bottom = bitumen, longest chains; top = refinery gas, shortest."},
 {q:"8(c)(ii)",head:"Use of naphtha",marks:1,topic:"Chemistry · Organic",
  question:"State one use for the naphtha fraction.",
  steps:["Naphtha is a chemical feedstock."],
  answer:"**Chemical feedstock** — making chemicals/plastics (or solvent).",
  trap:"'Fuel' unqualified is not accepted for naphtha."},
 {q:"9(a)",head:"Speed vs velocity",marks:2,topic:"Physics · Motion",
  question:"State the difference between speed and velocity.",
  steps:["Speed scalar, magnitude only. Velocity vector, magnitude and direction."],
  answer:"• **Speed** has magnitude only (scalar)\n• **Velocity** has magnitude **and direction** (vector)",
  trap:"One mark each — define both."},
 {q:"9(b)(i)",head:"Motion 0–10 s from graph",marks:1,topic:"Physics · Motion",
  question:"Velocity–time graph Figure 9.1. Describe motion between 0 and 10 seconds.",
  steps:["Curve gradient decreases: acceleration is decreasing/non-constant."],
  answer:"**Non-constant (decreasing) acceleration** — speeding up, but acceleration getting smaller.",
  trap:"Not constant acceleration — the graph is curved, not straight."},
 {q:"9(b)(ii)",head:"Acceleration from gradient",marks:2,topic:"Physics · Motion",
  question:"Calculate acceleration between 15 and 30 seconds from Figure 9.1.",
  steps:["a = (v−u)/t. Read velocities: at 15 s ≈1.25 m/s, at 30 s = 2.0 m/s.","a = (2.0−1.25) ÷ 15."],
  answer:"a = **0.050 m/s²**",
  trap:"Use gradient between 15 and 30 s, not velocity ÷ time from origin."},
 {q:"9(c)(i)",head:"Friction force",marks:3,topic:"Physics · Forces",
  question:"Car mass 1.2 kg, acceleration 5.0 m/s², driving force 10.5 N. Calculate friction forces.",
  steps:["Resultant force = ma = 1.2 × 5.0 = 6.0 N.","Friction = driving − resultant = 10.5 − 6.0."],
  answer:"Resultant = **6.0 N**; friction = 10.5 − 6.0 = **4.5 N**",
  trap:"Driving force is not resultant force — friction opposes it."},
 {q:"9(c)(ii)",head:"Maximum velocity from KE",marks:2,topic:"Physics · Energy",
  question:"At maximum velocity kinetic energy is 2.2 J, mass 1.2 kg. Calculate maximum velocity.",
  steps:["E = ½mv², so v² = 2E/m = 4.4 ÷ 1.2 = 3.67.","v = √3.67."],
  answer:"v = **1.9 m/s**",
  trap:"Rearrange and square-root — do not just divide energy by mass."},
 {q:"10(a)(i)",head:"Use of ultraviolet",marks:1,topic:"Physics · Waves",
  question:"State one use of ultraviolet radiation.",
  steps:["Any standard use: detecting fake bank notes, sterilisation, security marking, sun tanning."],
  answer:"**Detecting fake bank notes** (or sterilising equipment / security marking).",
  trap:"Pick one clear use, not a vague 'in hospitals'."},
 {q:"10(a)(ii)",head:"Harm from ultraviolet",marks:1,topic:"Physics · Waves",
  question:"State one harmful effect of ultraviolet radiation.",
  steps:["Damages skin/eye cells; sunburn; skin cancer."],
  answer:"**Damage to skin cells / sunburn / skin cancer** (or eye damage).",
  trap:"'Cancer' unqualified is too vague — say skin cancer."},
 {q:"10(b)(i)",head:"Longitudinal wave sentence",marks:2,topic:"Physics · Waves",
  question:"Complete: in a longitudinal wave, direction of … is … to direction of propagation.",
  steps:["Particles vibrate parallel to energy transfer."],
  answer:"Direction of **vibration** is **parallel** to direction of propagation.",
  trap:"Parallel = longitudinal; perpendicular = transverse."},
 {q:"10(b)(ii)",head:"Lowest ultrasound frequency",marks:1,topic:"Physics · Waves",
  question:"State lowest frequency of ultrasound, with unit.",
  steps:["Above human hearing limit 20 000 Hz."],
  answer:"**20 000 Hz** (20 kHz)",
  trap:"Include the unit — a number alone loses the mark."},
 {q:"10(b)(iii)",head:"Compressions pressure",marks:2,topic:"Physics · Waves",
  question:"State and explain pressure difference between compressions and rarefactions.",
  steps:["Compressions: particles closer, pressure greater. Rarefactions: particles further apart, pressure lower."],
  answer:"• At **compressions pressure is greater** because particles are **closer together**\n• At **rarefactions pressure is lower** because particles are **further apart**",
  trap:"Link pressure to particle spacing, not particle density wording alone."},
 {q:"10(c)",head:"Converging lens ray diagram",marks:3,topic:"Physics · Light",
  question:"Complete ray diagram Figure 10.1 to find image location; mark image with arrow.",
  steps:["Ray through centre of lens goes straight.","Ray parallel to axis refracts through principal focus F.","Image where rays cross: inverted arrow below axis."],
  answer:"Draw **two correct rays** from top of object (one through lens centre undeviated, one parallel then through F); mark **inverted image arrow** where they cross, between principal axis and crossing point.",
  trap:"Image is inverted and on opposite side of lens — arrow must point down."},
 {q:"11(a)(i)",head:"Resistance and length",marks:1,topic:"Physics · Electricity",
  question:"State change in resistance of metal wire when length doubles.",
  steps:["Resistance proportional to length."],
  answer:"Resistance **doubles**.",
  trap:"Say doubles, not just increases."},
 {q:"11(a)(ii)",head:"Resistance and area",marks:1,topic:"Physics · Electricity",
  question:"Wire A length 45 m resistance 12.6 Ω. Wire B same metal/length, twice cross-sectional area. Resistance of B?",
  steps:["Double area halves resistance: 12.6 ÷ 2."],
  answer:"**6.3 Ω**",
  trap:"Thicker wire = lower resistance."},
 {q:"11(b)(i)",head:"Total resistance circuit",marks:3,topic:"Physics · Electricity",
  question:"3.6 V cell across 40 Ω in series with two 20 Ω in parallel (Figure 11.1). Calculate total resistance.",
  steps:["Parallel pair: 1/R = 1/20+1/20, so R = 10 Ω.","Add series 40 Ω: total 50 Ω."],
  answer:"Parallel section = **10 Ω**; total = 10 + 40 = **50 Ω**",
  trap:"Do parallel first, then add series resistor."},
 {q:"11(b)(ii)",head:"Current at point X",marks:2,topic:"Physics · Electricity",
  question:"Calculate current at point X (in one parallel branch). Use total resistance 50 Ω, cell 3.6 V.",
  steps:["Total current I = V/R = 3.6 ÷ 50 = 0.072 A.","X is in one of two equal branches, so half: 0.036 A."],
  answer:"Total current **0.072 A**; current at X = **0.036 A**",
  trap:"X is not in main line — current splits equally between identical branches."},
 {q:"11(c)",head:"Energy supplied in a minute",marks:2,topic:"Physics · Electricity",
  question:"3.6 V cell, current 0.18 A. Calculate energy supplied in 1 minute.",
  steps:["E = VIt = 3.6 × 0.18 × 60."],
  answer:"E = **39 J**",
  trap:"Convert 1 minute to 60 seconds."},
 {q:"12(a)(i)",head:"Protons and neutrons in uranium",marks:1,topic:"Physics · Nuclear",
  question:"Nuclide notation ²³⁵₉₂U. State number of protons and neutrons.",
  steps:["Bottom number = protons 92. Neutrons = 235 − 92 = 143."],
  answer:"Protons = **92**, neutrons = **143**",
  trap:"Order matters: protons first, then neutrons."},
 {q:"12(a)(ii)",head:"Nuclear charge",marks:1,topic:"Physics · Nuclear",
  question:"State relative charge on nucleus of this isotope.",
  steps:["Each proton +1, neutrons 0, so +92."],
  answer:"**+92**",
  trap:"Electrons are not in nucleus — do not cancel charge."},
 {q:"12(a)(iii)",head:"Nuclear fission described",marks:1,topic:"Physics · Nuclear",
  question:"Describe process of nuclear fission.",
  steps:["Large nucleus splits into smaller nuclei."],
  answer:"**Splitting of a (large) nucleus** into smaller nuclei.",
  trap:"Fission = splitting; fusion = joining."},
 {q:"12(b)",head:"Background radiation source",marks:1,topic:"Physics · Nuclear",
  question:"State significant source of background radiation from outside Earth.",
  steps:["Cosmic rays from space / Sun / exploding stars."],
  answer:"**Cosmic rays**",
  trap:"Not sunlight — cosmic rays are the ionising radiation from space."},
 {q:"12(c)",head:"Reaction in the Sun",marks:2,topic:"Physics · Astrophysics",
  question:"Describe most common nuclear reaction in the Sun.",
  steps:["Nuclear fusion: hydrogen nuclei join to form helium."],
  answer:"**Nuclear fusion** of **hydrogen into helium**.",
  trap:"Fusion in Sun, fission in power stations — do not swap."},
 {q:"12(d)",head:"Radio wave Moon to Earth",marks:3,topic:"Physics · Astrophysics",
  question:"Moon orbits Earth in 27 days at 1030 m/s. Speed of light 3.0×10⁸ m/s. Calculate time for radio wave Moon to Earth.",
  steps:["Circumference = speed × time = 1030 × 27×24×3600 ≈ 2.40×10⁹ m.","Radius = circumference ÷ 2π ≈ 3.8×10⁸ m.","Time = distance ÷ c = 3.8×10⁸ ÷ 3.0×10⁸."],
  answer:"Orbit radius ≈ **3.8 × 10⁸ m**; time ≈ **1.3 s**",
  trap:"Find Earth–Moon distance first from orbit; do not use circumference as distance."},
 {q:"12(e)",head:"Big Bang Theory stated",marks:2,topic:"Physics · Astrophysics",
  question:"State the Big Bang Theory.",
  steps:["Universe expanded from single point of high density/temperature; still expanding; ~13.8 billion years old. Pick two."],
  answer:"• Universe **expanded from a single point** of very high density and temperature\n• Universe is **still expanding** (age about **13.8 billion years**)",
  trap:"Two separate points needed — expansion origin plus still expanding/age."}
 ]
};
};
