const getTimestamp = () => {
  return new Date().toISOString();
}

const isUnder = (timestamp: string, minutes: number) => {
  const now = new Date();
  const time = new Date(timestamp);
  const diff = (now.getTime() - time.getTime()) / 1000 / 60;
  return diff < minutes;
};

export { getTimestamp, isUnder };