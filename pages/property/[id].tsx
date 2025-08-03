import { useRouter } from "next/router";
import { PROPERTYLISTINGSAMPLE } from "@/constants";
import PropertyDetail from "@/components/property/PropertyDetail";
import BookingSection from "@/components/property/BookingSection";
import ReviewSection from "@/components/property/ReviewSection";

export default function PropertyPage() {
  const router = useRouter();
  const { id } = router.query;

  const property = PROPERTYLISTINGSAMPLE.find((item) => item.name === id);

  if (!property) return <p>Property not found</p>;

  // Dummy reviews array for now
  const reviews = [
    {
      name: "Alice",
      avatar: "/assets/image2.jpg",
      rating: 5,
      comment: "Amazing place! Would come again.",
    },
    {
      name: "Esther",
      avatar: "/assets/image.jpg",
      rating: 4,
      comment: "Great value and lovely location.",
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
      <div className="flex-1">
        <PropertyDetail property={property}/>
        <ReviewSection reviews={reviews} />
      </div>
      <div className="w-full lg:w-1/3 text-gray-500">
        <BookingSection price={property.price} />
      </div>
    </div>
  );
}

