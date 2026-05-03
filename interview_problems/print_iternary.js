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

function print() {
    let iternary = {
        'Chennai' : 'Bangalore',
        'Bombay' : 'Delhi',
        'Goa' : 'Chennai',
        'Delhi' : 'Goa'
    }
    const values = Object.values(iternary)
    const keys = Object.keys(iternary);
    let source = Object.keys(iternary).filter((city) => { if(!values.includes(city)) return city });
    const end = Object.values(iternary).filter((city) => { if(!keys.includes(city)) return city });
    console.log(source, end);
    let destination

    while(true) {
        destination = iternary[source];
        console.log(`${source} -> ${destination}`);
        if(end.includes(destination)) break;
        else source = destination;
    }
}

print()