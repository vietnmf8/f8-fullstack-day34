import Button from "@/components/Button";
import { useState } from "react";

/* Hook: Móc: biểu thị viết bên trong Component
    - Quy tắc: 
        -  luôn bắt đầu bằng use, 
        - phải dùng ở top-level ở trong component (không nằm trong bất cứ ngoặc nào, ngoại trừ {} của chính component)
        - Không được nằm sau bất cứ "return" nào
    - Hook có 2 loại:
        - Built-in (có sẵn) hook: Là các hook của React cung cấp
        - Custom hook: Là các hook tự tạo


    Học về State:
        - Sử dụng "useState" Hook
        - Cú pháp: [state, setState] = useState(initialValue)
        - setState: Cập nhật giá trị của state, là hàm bất đồng bộ, cập nhật giá trị mới sau khi Component được re-render

    - Điều gì xảy ra khi setState:
    1. Lên lịch cho việc cập nhật state
    2. Thực hiện cập nhật lại State
    3. Re-render lại component (gọi lại component/hàm với giá trị mới của state)
*/

function Home() {
    const [count, setCount] = useState(0);
    
    console.log(`re-render: `, count);

    return (
        <>
            <h1>Home</h1>
            <Button onClick={() => setCount(count + 1)}>
                Count is {count}
            </Button>
        </>
    );
}

export default Home;
