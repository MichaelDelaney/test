/**
 * Deterministic offer analysis logic
 * 
 * Net = price - concessions - (price * 0.015)
 * 
 * Risk scoring:
 * - Financing type: cash=1, conventional=2, FHA/VA=3
 * - inspection: +1, appraisal: +1, financing: +2
 * - <20% down: +1, >45 days: +1
 * 
 * Score = net - (risk * 2000)
 */

export function analyzeOffers(offers) {
  const analyzedOffers = offers.map(offer => {
    // Calculate net
    const net = offer.price - (offer.concessions || 0) - (offer.price * 0.015);

    // Calculate risk score
    let riskScore = 0;

    // Financing type
    switch (offer.financing_type.toLowerCase()) {
      case 'cash':
        riskScore += 1;
        break;
      case 'conventional':
        riskScore += 2;
        break;
      case 'fha':
      case 'va':
        riskScore += 3;
        break;
      default:
        riskScore += 2;
    }

    // Inspection, appraisal, financing contingencies
    if (offer.inspection) riskScore += 1;
    if (offer.appraisal) riskScore += 1;
    if (offer.financing) riskScore += 2;

    // Down payment below 20%
    if (offer.down_payment_pct && offer.down_payment_pct < 20) {
      riskScore += 1;
    }

    // Closing period > 45 days
    if (offer.closing_days && offer.closing_days > 45) {
      riskScore += 1;
    }

    // Final ranking score
    const rankingScore = net - riskScore * 2000;

    return {
      id: offer.id,
      price: offer.price,
      net,
      riskScore,
      rankingScore,
      financingType: offer.financing_type,
      downPaymentPct: offer.down_payment_pct,
      closingDays: offer.closing_days,
      concessions: offer.concessions,
      buyerName: offer.buyer_name,
    };
  });

  // Sort by ranking score descending
  const rankedOffers = analyzedOffers.sort((a, b) => b.rankingScore - a.rankingScore);

  return {
    rankedOffers,
    recommended: rankedOffers[0],
    recommendedOfferId: rankedOffers[0]?.id,
  };
}
