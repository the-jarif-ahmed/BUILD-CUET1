export function calculateMetrics(transcript, durationSeconds) {
  if (!transcript || typeof transcript !== 'string') {
    return { wpm: 0, fillerWords: [], totalFillerCount: 0 };
  }

  // Calculate WPM
  const words = transcript.trim().split(/\s+/).filter(word => word.length > 0);
  const totalWords = words.length;
  
  // Guard against 0 duration
  const validDuration = durationSeconds > 0 ? durationSeconds : 1; 
  const wpm = Math.round(totalWords / (validDuration / 60));

  // Detect filler words
  const fillerList = ["um", "uh", "like", "you know", "basically", "so", "ah"];
  const fillerCounts = {};
  let totalFillerCount = 0;

  const lowerTranscript = transcript.toLowerCase();

  fillerList.forEach(filler => {
    // Regex to match whole words/phrases
    const regex = new RegExp(`\\b${filler}\\b`, 'gi');
    const matches = lowerTranscript.match(regex);
    if (matches) {
      fillerCounts[filler] = matches.length;
      totalFillerCount += matches.length;
    }
  });

  // Convert to array of objects for easier mapping in UI
  const fillerWordsArray = Object.keys(fillerCounts).map(word => ({
    word,
    count: fillerCounts[word]
  })).sort((a, b) => b.count - a.count);

  return {
    wpm,
    fillerWords: fillerWordsArray,
    totalFillerCount
  };
}
