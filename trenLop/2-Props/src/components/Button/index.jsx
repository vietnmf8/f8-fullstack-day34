import PropTypes from "prop-types";
/* prop-types: Là một thư viện dùng để validation (định kiểu) cho props. Được install sẵn khi tạo dự án với Vite */

function Button({ type, size = "m", children, onClick }) {
    /* Tính bất biến:
     Vì props có tính bất biến => Không gán lại được props
     VD: Không thể gán lại props.title = "ABC"
     => Dùng destructuring để lấy trực tiếp thuộc tính trong props
     { title } = props tương đương với let title = props.title
     có biến mới title => gán lại được => title = "ABC"
   */
    return (
        <button size={size} type={type} onClick={onClick}>
            {children}
        </button>
    );
}

Button.propTypes = {
    type: PropTypes.string.isRequired, // Kiểu chuỗi
    onClick: PropTypes.func, // Hàm

    /* .oneOfType: Chấp nhận một trong các kiểu sau: */
    // children: PropTypes.oneOfType([
    //     PropTypes.string, // Kiểu chuỗi
    //     PropTypes.number, // Hoặc kiểu số
    // ]),

    /* .node: Bất cứ cái gì có thể render được: chuỗi, số, element, mảng (children) */
    children: PropTypes.node, // Hợp lý nhất cho Button, vì mình không biết người dùng sẽ truyền kiểu nào

    /* .oneOf: Chấp nhận một trong các giá trị sau: */
    size: PropTypes.oneOf(["s", "m", "l"]),

    /* 
    .arrayOf(PropTypes.number): Truyền một mảng và các phần tử của nó phải được định kiểu
    .objectOf(PropTypes.number): Truyền một object và định kiểu các phần tử bên trong
    */

    /*
    - shape({...}): Object có thể mở rộng (VD: dữ liệu API có nhiều key phụ)
    - exact({...}): Object có cấu trúc cố định, nghiêm ngặt (VD: config, theme, user info cố định)
    */

    /*
    {
        id: 1,
        name: "Nguyen Van A",
        age: 18
    }
    */

    /* shape */
    // data: PropTypes.shape({
    //     id: PropTypes.number.isRequired, // bắt buộc phải truyền
    //     name: PropTypes.string, // Có thể thay đổi (không bắt buộc)
    //     age: PropTypes.number,
    //     //.. Có thể có thêm trường, mở rộng
    // })

    /* exact: nghiêm ngặt chính xác tuyệt đối có các trường */
    data: PropTypes.shape({
        id: PropTypes.number.isRequired, // bắt buộc phải truyền
        name: PropTypes.string, // Có thể thay đổi (không bắt buộc)
        age: PropTypes.number,
        //.. Có thể có thêm trường, mở rộng
    }),

    link: (props, propName, componentName) => {
        const value = props[propName];
        if (
            value &&
            !value.startWith("http://") &&
            !value.startWith("https://")
        ) {
            return new Error(
                "Invalid prop `" +
                    propName +
                    "` supplied to" +
                    " `" +
                    componentName +
                    "`. Validation failed."
            );
        }
    },
};

export default Button;
