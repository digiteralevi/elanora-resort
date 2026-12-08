window.ELD={"C":{"p":"#1c4f9e","n":"#0a1f44","a":"#7fb2d9","w":"#fafcfd","m":"#e7eff5","s":"#f3c774","si":"#2b1c00"},"rooms":[{"id":"classic","n":"The Classic","p":4200,"pw":4900,"g":2},{"id":"deluxe","n":"Deluxe King","p":5800,"pw":6700,"g":3},{"id":"family","n":"Family Twin","p":7900,"pw":8900,"g":5},{"id":"suite","n":"Courtyard Suite","p":9800,"pw":11500,"g":4},{"id":"villa","n":"Garden Villa","p":16500,"pw":18900,"g":6},{"id":"residence","n":"The Residence","p":24000,"pw":27500,"g":10}],"menu":[{"name":"Breakfast","items":[{"id":"toast","n":"Avocado and egg toast","p":320},{"id":"crepe","n":"Strawberry crêpes","p":290},{"id":"-lanora-silog","n":"Élanora silog","p":340},{"id":"champorado","n":"Champorado","p":220}]},{"name":"From the grill","items":[{"id":"ribs","n":"Smoked baby back ribs","p":620},{"id":"chop","n":"Herb-grilled pork chop","p":480},{"id":"grill","n":"Mixed skewers","p":360},{"id":"burger","n":"House burger","p":420}]},{"name":"Sea and garden","items":[{"id":"salmon","n":"Seared salmon","p":690},{"id":"prawn","n":"Prawn spaghetti","p":450},{"id":"stew","n":"Prawn and rice stew","p":470},{"id":"bowl","n":"Garden grain bowl","p":360},{"id":"pesto","n":"Pesto farfalle","p":350}]},{"name":"Wood-fired pizza","items":[{"id":"marg","n":"Margherita","p":420},{"id":"fire","n":"Wild mushroom","p":480}]},{"name":"Sweets","items":[{"id":"cheese","n":"Blueberry cheesecake","p":260},{"id":"panna","n":"Strawberry panna cotta","p":230},{"id":"choc","n":"Dark chocolate cake","p":240}]},{"name":"Drinks","items":[{"id":"mango","n":"Pangasinan mango cooler","p":190},{"id":"straw","n":"Strawberry lime iced tea","p":170},{"id":"mint","n":"Mint lemonade","p":160},{"id":"latte","n":"Iced Spanish latte","p":180}]}]};window.ELT=function tile(seed, C) {
    var h = 2166136261, i; seed = String(seed);
    for (i = 0; i < seed.length; i++) { h ^= seed.charCodeAt(i); h = Math.imul(h, 16777619); }
    function r(n) { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) % n; }
    r(9); r(9);
    var cs = [[C.p, C.a, C.n], [C.n, C.p, C.a], [C.a, C.n, C.p], [C.p, C.n, C.a]][r(4)], a = cs[0], b = cs[1], c = cs[2], q = '';
    var corner = r(4), petal = r(4), mid = r(4), heart = r(3);
    if (corner === 0) q += '<circle r="36" fill="' + a + '"/><circle r="29" fill="' + C.w + '"/><circle r="22" fill="' + b + '"/><circle r="9" fill="' + C.w + '"/>';
    if (corner === 1) q += '<path d="M0 0H34L0 34Z" fill="' + a + '"/><path d="M0 0H22L0 22Z" fill="' + C.w + '"/><path d="M0 0H14L0 14Z" fill="' + b + '"/>';
    if (corner === 2) q += '<path d="M0 0H30Q30 30 0 30Z" fill="' + b + '"/><path d="M0 0Q26 4 30 30Q4 26 0 0Z" fill="' + C.w + '"/><circle cx="30" cy="30" r="4" fill="' + a + '"/>';
    if (corner === 3) q += '<circle r="38" fill="none" stroke="' + a + '" stroke-width="5"/><circle r="27" fill="none" stroke="' + b + '" stroke-width="5"/><circle r="15" fill="' + a + '"/>';
    if (petal === 0) q += '<path d="M50 50C50 36 43 28 32 32C28 43 36 50 50 50Z" fill="' + c + '"/><path d="M50 50C48 42 44 38 37 37C38 44 42 48 50 50Z" fill="' + C.w + '"/>';
    if (petal === 1) q += '<path d="M50 50L50 26Q40 32 36 36Q32 40 26 50Z" fill="' + c + '"/>';
    if (petal === 2) q += '<path d="M50 50Q34 46 30 30Q46 34 50 50Z" fill="' + a + '"/><path d="M50 50V28Q45 36 50 50Z" fill="' + b + '"/>';
    if (petal === 3) q += '<path d="M50 34A16 16 0 0 0 34 50L50 50Z" fill="' + b + '"/><circle cx="38" cy="38" r="3.4" fill="' + c + '"/>';
    if (mid === 0) q += '<path d="M50 0L57 9L50 18L43 9Z" fill="' + c + '"/>';
    if (mid === 1) q += '<circle cx="50" cy="0" r="11" fill="' + c + '"/><circle cx="50" cy="0" r="5" fill="' + C.w + '"/>';
    if (mid === 2) q += '<path d="M42 0Q50 22 58 0Z" fill="' + a + '"/>';
    if (mid === 3) q += '<path d="M50 4V20M44 8Q50 12 56 8" fill="none" stroke="' + a + '" stroke-width="3"/>';
    var s = '<rect width="100" height="100" fill="' + C.w + '"/>';
    for (i = 0; i < 4; i++) s += '<g transform="rotate(' + i * 90 + ' 50 50)">' + q + '</g>';
    s += heart === 0 ? '<circle cx="50" cy="50" r="5" fill="' + C.w + '"/>' : heart === 1 ? '<circle cx="50" cy="50" r="7" fill="' + a + '"/><circle cx="50" cy="50" r="3" fill="' + C.w + '"/>' : '<path d="M50 42L58 50L50 58L42 50Z" fill="' + C.w + '"/>';
    return '<svg class="tl" viewBox="0 0 100 100" aria-hidden="true">' + s + '</svg>';
  };