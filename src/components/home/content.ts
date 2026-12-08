const MEAL_IMAGES = "https://www.themealdb.com/images/media/meals";

export const HERO_IMAGE = {
  src: `${MEAL_IMAGES}/ustsqw1468250014.jpg`,
  alt: "Spicy Arrabiata Penne",
};

/** Each term returns results from TheMealDB `search.php`. */
export const POPULAR_SEARCHES = ["chicken", "salad", "curry", "soup", "cake"];

/**
 * TheMealDB `list.php?a=list` returns ~200 nationalities, most with no recipes,
 * and recipes mix forms ("Italian" vs "India"). `area` is the exact value
 * that `filter.php?a=` accepts.
 */
export const FEATURED_CUISINES = [
  { label: "Italian", area: "Italian", thumbnail: `${MEAL_IMAGES}/wtsvxx1511296896.jpg` },
  { label: "Indian", area: "India", thumbnail: `${MEAL_IMAGES}/wyxwsp1486979827.jpg` },
  { label: "French", area: "France", thumbnail: `${MEAL_IMAGES}/vtqxtu1511784197.jpg` },
  { label: "Mexican", area: "Mexican", thumbnail: `${MEAL_IMAGES}/uuqvwu1504629254.jpg` },
  { label: "Japanese", area: "Japanese", thumbnail: `${MEAL_IMAGES}/tyywsw1505930373.jpg` },
  { label: "Thai", area: "Thai", thumbnail: `${MEAL_IMAGES}/2wx8cm1763373419.jpg` },
  { label: "Greek", area: "Greek", thumbnail: `${MEAL_IMAGES}/k29viq1585565980.jpg` },
  { label: "Moroccan", area: "Moroccan", thumbnail: `${MEAL_IMAGES}/qxytrx1511304021.jpg` },
] as const;
