import { categories } from "../../../core/api/mockdata";

export default function CategoryTabs() {
  return (
    <>

    <div className="px-8 py-8">
      <h2 className="
        text-[20px]
        font-bold
        mb-4
      ">
        Explore Categories
      </h2>

      <div className="
        flex
        gap-12
        overflow-x-auto
      ">
        {categories.map((category) => (
          <div
            key={category.id}
            className="
              flex
              flex-col
              items-center
              cursor-pointer
            "
          >
            <img
              src={category.image}
              className="w-[90px]"
            />

            <span className="mt-2 text-[13px]">
              {category.name}
            </span>
          </div>
        ))}
      </div>
      </div>
    </>
  );
}