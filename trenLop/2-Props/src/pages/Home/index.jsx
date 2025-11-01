import Button from "@/components/Button";


/* Hook: Móc: biểu thị viết bên trong Component
    - Quy tắc:  luôn bắt đầu bằng use
    - Hook có 2 loại:
        - Built-in (có sẵn) hook: Là các hook của React cung cấp
        - Custom hook: Là các hook tự tạo


    Học về State:
        - Sử dụng "useState" Hook
*/



function Home() {
    // Quy tắc đặt tên:
    // - Hàm trực tiếp xử lý thì đặt là handle...
    // - Hàm lắng nghe sự kiện thì đặt là on...
    function handleClick1() {
        console.log(1);
    }

    function handleClick2() {
        console.log(2);
    }

    return (
        <>
            <h1>Home</h1>

            <Button
                size="s"
                data={{ id: 123 }}
                type="button"
                onClick={handleClick1}
                link="https://google.com"
            >
                Click me!
            </Button>

            <Button size="m" type="button" onClick={handleClick2}>
                Check
            </Button>

            <Button size="l" type="button" onClick={handleClick2}>
                <i>Italic Content</i>
            </Button>
        </>
    );
}

export default Home;
