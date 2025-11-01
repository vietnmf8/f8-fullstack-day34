/* Side Effect là gì?
- Là bất kỳ hành động nào xảy ra bên ngoài phạm vi logic thuần (pure logic) của component.

- VD1: 
function add(a, b) {
  return a + b; // chỉ tính toán, không ảnh hưởng bên ngoài
}
=> Không có side Effect

- VD2:
function add(a, b) {
  console.log("Tính toán"); // ghi ra console → tác dụng phụ
  return a + b;
}
=> có side Effect


Một số tình huống phổ biến:
- Gọi API
- LocalStorage
- Tương tác DOM


*/

import Button from "@/components/Button";
import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";

/* useEffect:
- Xử lý những cái side Effect (tác dụng phụ) không mong muốn và ảnh hưởng ra bên ngoài:
- Cú pháp:
    - useEffect(callback, [dependencies])
- Cách hoạt động:
1. Callback LUÔN được gọi trong lần đầu sử dụng component
2. Callback sẽ được gọi khi component re-render với ít nhất 1 deps thay đổi
3. Callback được gọi bất đồng bộ (sau khi render được UI vào DOM)
*/

/* 
React re-render component khi có bất kỳ dữ liệu đầu vào nào thay đổi (không chỉ có state (useState) mà còn có cả Router khi Link to..., tức là thay đổi đường dẫn cũng re-render)

-Deps có thể là bất  cứ giá trị nào không chỉ là state, mà có thể là biến thường
- useSearchParams cũng là 1 hook, param thay đổi thì cũng re-render
*/
function Products() {
    const [params] = useSearchParams();

    const [count1, setCount1] = useState(0);
    const [count2, setCount2] = useState(0);
    const [products, setProducts] = useState([]);
    const [lastPage, setLastPage] = useState(1);

    const [isLoading, setIsLoading] = useState(true);

    // Lấy value từ param
    const currentPage = Number(params.get("page"));

    console.log(`render`);

    /* Xử lý bất đồng bộ */
    useEffect(() => {
        setIsLoading(true);
        fetch(`https://api01.f8team.dev/api/products?page=${currentPage}`)
            .then((res) => res.json())
            .then((response) => {
                setProducts(response.data.items);
                setLastPage(response.data.pagination.last_page);
            })
            .finally(() => {
                setIsLoading(false);
            });
    }, [currentPage]);

    /* Phân trang */
    const renderPagination = () => {
        // const pages = [];
        // for (let i = 0; i < lastPage; i++) {
        //     const pageNum = i + 1;
        //     const isActive = pageNum === currentPage;
        //     pages.push(
        //         <Link
        //             key={i}
        //             style={{
        //                 display: "inline-block",
        //                 padding: 4,
        //                 border: "1px solid #333",
        //                 background: isActive ? "orange" : "",
        //             }}
        //             to={`?page=${pageNum}`}
        //         >
        //             {pageNum}
        //         </Link>
        //     );
        // }

        // return pages;

        /* Cách 2: Tạo mảng 12 phần tử empty sau đó fill nội dung */
        return Array(lastPage)
            .fill()
            .map((_, index) => {
                const pageNum = index + 1;
                const isActive = pageNum === currentPage;
                return (
                    <Link
                        key={index}
                        style={{
                            display: "inline-block",
                            padding: 4,
                            border: "1px solid #333",
                            background: isActive ? "orange" : "",
                        }}
                        to={`?page=${pageNum}`}
                    >
                        {pageNum}
                    </Link>
                );
            });
    };

    /* JSX */
    return (
        <>
            <h1>Products</h1>
            <Button onClick={() => setCount1(count1 + 1)}>
                Count 1 is {count1}
            </Button>

            <Button onClick={() => setCount2(count2 + 1)}>
                Count 2 is {count2}
            </Button>

            {isLoading && <div>...Loading</div>}

            <ul>
                {products.map((product) => (
                    <li key={product.id}>
                        {product.id}. {product.title}
                    </li>
                ))}
            </ul>

            <ul
                style={{
                    display: "flex",
                    listStyle: "none",
                    gap: 20,
                }}
            >
                {renderPagination()}
            </ul>
        </>
    );
}

export default Products;
