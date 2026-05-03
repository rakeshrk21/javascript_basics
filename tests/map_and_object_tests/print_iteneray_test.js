//    # Input:
//            # "Chennai" -> "Bangalore"
//            # "Bombay" -> "Delhi"
//            # "Goa"    -> "Chennai"
//            # "Delhi"  -> "Goa"
//            #
//            # 1. Find start and end cities in itinerary
//# 2. Find complete itinerary
//# Output:
//            # Bombay->Delhi, Delhi->Goa, Goa->Chennai, Chennai->Bangalore,

function printItenary() {
  const itenary = {
    Bombay: "Delhi",
    Delhi: "Goa",
    Goa: "Chennai",
    Chennai: "Bangalore",
  };
  const source = Object.keys(itenary);
  const destinations = Object.values(itenary);
  let start, end;

  for (let city of source) {
    if (!destinations.includes(city)) {
      start = city;
    }
  }

  for (let city of destinations) {
    if (!source.includes(city)) {
      end = city;
    }
  }

  console.log(`start : ${start} and end: ${end}`);

  let city = start;
  while (city !== end) {
    console.log(`${city} -> ${itenary[city]},`);
    city = itenary[city];
  }
}

printItenary();
