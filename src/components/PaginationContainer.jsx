//folosit pt a arata numarul de pagine + de a trece de la o pagina la alta

import { useLoaderData, useLocation, useNavigate } from "react-router-dom";

const PaginationContainer = () => {
  const { meta } = useLoaderData(); // pe obiectul meta avem: categories, companies, pagination: {page: 1, pageSize: 10, pageCount: 3, tootale: 21} -> pt produsele afisate in acel moment
  const { pageCount, page } = meta.pagination;

  const pages = Array.from({ length: pageCount }, (_, index) => {
    return index + 1;
  }); // ->returnează: [1, 2, 3]

  const { search, pathname } = useLocation(); // -> useLocation() este un hook care returneaza cele 2 proprietati {search, pathname}
  const navigate = useNavigate();

  const handlePageChange = (pageNumber) => {
    // console.log("search is: " + search); //-> search is: ; search se refera la search params, in acest caz nu aveam nici unu
    const searchParams = new URLSearchParams(search); //se creaza un obiect care permite citirea sau modificarea parametrilor din acel query string (adica search)
    searchParams.set("page", pageNumber);
    navigate(`${pathname}?${searchParams.toString()}`);

    // console.log('pathname is":' + pathname); //-> pathname is":/products

    // console.log("pageNumber is: " + pageNumber); //pageNumber is: 2
    // console.log("log de pe PaginationContainer.jsx");
  };

  if (pageCount < 2) return null;

  return (
    <div className="mt-16 flex justify-end">
      <div className="join">
        <button
          className="btn btn-xs sm:btn-md join-item"
          onClick={() => {
            let prevPage = page - 1;
            if (prevPage < 1) prevPage = pageCount;
            handlePageChange(prevPage);
          }}
        >
          Prev
        </button>
        {pages.map((pageNumber) => {
          return (
            <button
              key={pageNumber}
              onClick={() => handlePageChange(pageNumber)}
              className={`btn btn-xs sm:btn-md border-none join-item ${pageNumber === page ? "bg-base-300 border-base-300" : ""}`}
            >
              {pageNumber}
            </button>
          );
        })}
        <button
          className="btn btn-xs sm:btn-md join-item"
          onClick={() => {
            let nextPage = page + 1;
            if (nextPage > pageCount) nextPage = 1;

            handlePageChange(nextPage);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default PaginationContainer;

/*
Scenariu de funtionalitate:
- ruta /products (pathname = "/products")

- filtru activ în URL (search = "?search=table")

- apas butonul pentru pagina 2 (pageNumber = 2)

[Click pe butonul "2"]
        │
        ▼
handlePageChange(pageNumber = 2)
        │
        ├─── 1. Citește parametrii actuali din URL
        │       search = "?search=table"
        │       new URLSearchParams(search)
        │           └──► obiect cu: { search: "table" }
        │
        ├─── 2. Modifică / adaugă cheia "page" (pe loc, fără să creeze alt obiect)
        │       searchParams.set("page", 2)
        │           └──► obiectul devine: { search: "table", page: "2" }
        │
        └─── 3. Construiește noul URL și navighează la el
                pathname               ──► "/products"
                searchParams.toString() ──► "search=table&page=2"
                ─────────────────────────────────────────────────
                navigate("/products?search=table&page=2")
                        │
                        ▼
                [URL-ul se schimbă în browser]
                        │
                        ▼
                [React Router rulează loader-ul]
                        │
                        ▼
                [Vin produsele de pe pagina 2, filtrate după "table"]


                
*/
