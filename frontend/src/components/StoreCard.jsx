import RatingStars from "./RatingStars";

export default function StoreCard({ store, onRate }) {
  return (
    <div className="card bg-base-100 shadow-md p-4">
      <div className="flex flex-col gap-2">
        <h2 className="text-lg font-semibold">{store.name}</h2>
        <p className="text-sm text-gray-500">{store.address}</p>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-sm">Overall Rating: </span>
            <RatingStars rating={store.overall_rating || 0} />
          </div>
          {onRate && (
            <div>
              <span className="text-sm mr-1">Your Rating: </span>
              <RatingStars
                rating={store.user_rating || 0}
                onRate={(star) => onRate(store.id, star)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
