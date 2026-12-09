interface LoadMoreProps {
  onLoadMore: () => void;
  isLoading: boolean;
}

export default function LoadMore({ onLoadMore, isLoading }: LoadMoreProps) {
  return (
    <button
      type="button"
      onClick={onLoadMore}
      className="flex justify-center items-center mx-auto w-full max-w-[176px] h-12 font-medium leading-[1.25] tracking-tight text-bg-primary bg-button rounded-[30px] hover:bg-button-hover focus:bg-button-hover focus:outline-none transition-colors duration-250 ease-in-out"
    >
      {isLoading ? "Loading..." : "Load more"}
    </button>
  );
}