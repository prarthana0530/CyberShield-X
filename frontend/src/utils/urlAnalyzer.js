
const SHORTENED_DOMAINS = [
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "is.gd",
  "cutt.ly",
  "ow.ly",
  "buff.ly",
  "rebrand.ly",
];

const SUSPICIOUS_WORDS = [
  "login",
  "verify",
  "verification",
  "account",
  "password",
  "secure",
  "update",
  "wallet",
  "banking",
  "signin",
  "confirm",
  "payment",
  "suspended",
];

const KNOWN_BRANDS = [
  "google",
  "microsoft",
  "apple",
  "amazon",
  "paypal",
  "facebook",
  "instagram",
  "netflix",
];

function calculateEntropy(value) {
  if (!value) return 0;

  const frequencies = {};

  for (const character of value) {
    frequencies[character] = (frequencies[character] || 0) + 1;
  }

  return Object.values(frequencies).reduce((total, count) => {
    const probability = count / value.length;
    return total - probability * Math.log2(probability);
  }, 0);
}

function levenshteinDistance(a, b) {
  const matrix = Array.from(
    { length: a.length + 1 },
    () => Array(b.length + 1).fill(0)
  );

  for (let i = 0; i <= a.length; i++) matrix[i][0] = i;
  for (let j = 0; j <= b.length; j++) matrix[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;

      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1,
        matrix[i][j - 1] + 1,
        matrix[i - 1][j - 1] + cost
      );
    }
  }

  return matrix[a.length][b.length];
}

function isIPv4(hostname) {
  const parts = hostname.split(".");

  return (
    parts.length === 4 &&
    parts.every(
      (part) =>
        /^\d+$/.test(part) &&
        Number(part) >= 0 &&
        Number(part) <= 255
    )
  );
}

function addFinding(findings, title, description, severity, points) {
  findings.push({ title, description, severity, points });
}

export function analyzeUrl(input) {
  const findings = [];
  const rawUrl = input.trim();

  if (!rawUrl) {
    return {
      valid: false,
      message: "Please enter a URL.",
      score: 0,
      risk: "Unknown",
      findings: [],
    };
  }

  if (rawUrl.length > 2048) {
    return {
      valid: false,
      message: "The URL is too long to analyze.",
      score: 0,
      risk: "Unknown",
      findings: [],
    };
  }

  if (/\s/.test(rawUrl)) {
    return {
      valid: false,
      message: "The URL contains spaces. Check the address and try again.",
      score: 0,
      risk: "Unknown",
      findings: [],
    };
  }

  let parsedUrl;

  try {
    parsedUrl = new URL(
      /^[a-zA-Z][a-zA-Z\d+.-]*:\/\//.test(rawUrl)
        ? rawUrl
        : `https://${rawUrl}`
    );
  } catch {
    return {
      valid: false,
      message: "This does not appear to be a valid URL.",
      score: 0,
      risk: "Unknown",
      findings: [],
    };
  }

  if (!["http:", "https:"].includes(parsedUrl.protocol)) {
    return {
      valid: false,
      message: "Only HTTP and HTTPS web addresses can be analyzed.",
      score: 0,
      risk: "Unknown",
      findings: [],
    };
  }

  const hostname = parsedUrl.hostname.toLowerCase();
  const domainParts = hostname.split(".");
  const mainDomain = domainParts.length >= 2
    ? domainParts[domainParts.length - 2]
    : hostname;

  // 1. Plain HTTP
  if (parsedUrl.protocol === "http:") {
    addFinding(
      findings,
      "Unencrypted HTTP connection",
      "The URL does not use HTTPS. Information sent to the site may not be encrypted.",
      "Medium",
      15
    );
  }

  // 2. IP address
  if (isIPv4(hostname) || hostname.startsWith("[") && hostname.endsWith("]")) {
    addFinding(
      findings,
      "IP address used as hostname",
      "The address uses an IP instead of a conventional domain name. This deserves additional verification.",
      "Medium",
      20
    );
  }

  // 3. Punycode / internationalized domain
  if (hostname.split(".").some((part) => part.startsWith("xn--"))) {
    addFinding(
      findings,
      "Punycode domain detected",
      "The domain contains an internationalized label. Check carefully for lookalike characters.",
      "High",
      25
    );
  }

  // 4. URL credentials / @ sign
  if (parsedUrl.username || parsedUrl.password || rawUrl.includes("@")) {
    addFinding(
      findings,
      "Unusual URL credentials or @ symbol",
      "The address contains user-information syntax that can make the real destination confusing.",
      "High",
      25
    );
  }

  // 5. Shortened URL
  if (SHORTENED_DOMAINS.includes(hostname)) {
    addFinding(
      findings,
      "URL shortening service",
      "The destination is hidden behind a shortened URL. Verify the final destination before visiting.",
      "Medium",
      15
    );
  }

  // 6. Excessive subdomains
  if (domainParts.length > 4) {
    addFinding(
      findings,
      "Unusually many domain sections",
      "The hostname contains several subdomain levels. Check which organization actually controls it.",
      "Medium",
      10
    );
  }

  // 7. Suspicious words
  const fullAddress = `${hostname}${parsedUrl.pathname}${parsedUrl.search}`.toLowerCase();
  const matchedWords = SUSPICIOUS_WORDS.filter((word) =>
    fullAddress.includes(word)
  );

  if (matchedWords.length > 0) {
    addFinding(
      findings,
      "Sensitive-action wording",
      `The URL contains these words: ${matchedWords.join(", ")}. Such wording can appear in phishing links, but is not proof of malicious activity.`,
      "Low",
      Math.min(matchedWords.length * 3, 12)
    );
  }

  // 8. Domain character entropy
  const entropy = calculateEntropy(mainDomain);

  if (mainDomain.length >= 12 && entropy > 3.5) {
    addFinding(
      findings,
      "Unusual domain character pattern",
      "The main domain has a relatively varied character pattern. This is a weak signal and needs other evidence.",
      "Low",
      8
    );
  }

  // 9. Brand lookalike check
  const normalizedDomain = mainDomain.replace(/[^a-z0-9]/g, "");

  for (const brand of KNOWN_BRANDS) {
    const distance = levenshteinDistance(normalizedDomain, brand);

    if (
      normalizedDomain !== brand &&
      distance > 0 &&
      distance <= 1 &&
      normalizedDomain.length >= 5
    ) {
      addFinding(
        findings,
        "Possible brand lookalike",
        `The domain name resembles "${brand}". Verify that it belongs to the genuine organization.`,
        "High",
        25
      );
      break;
    }
  }

  // 10. Non-standard port
  if (parsedUrl.port && !["80", "443"].includes(parsedUrl.port)) {
    addFinding(
      findings,
      "Non-standard web port",
      `The URL uses port ${parsedUrl.port}. This is not automatically malicious, but should be checked.`,
      "Low",
      8
    );
  }

  const score = Math.min(
    findings.reduce((total, finding) => total + finding.points, 0),
    100
  );

  let risk = "Low";

  if (score >= 50) {
    risk = "High";
  } else if (score >= 20) {
    risk = "Medium";
  }

  if (findings.length === 0) {
    addFinding(
      findings,
      "No listed warning patterns found",
      "The local checks did not identify the patterns they are designed to detect. This does not prove the URL is safe.",
      "Info",
      0
    );
  }

  return {
    valid: true,
    normalizedUrl: parsedUrl.href,
    hostname,
    protocol: parsedUrl.protocol,
    score,
    risk,
    findings,
    analyzedAt: new Date().toISOString(),
    note: "Local heuristic analysis only. No live reputation database was queried.",
  };
}
