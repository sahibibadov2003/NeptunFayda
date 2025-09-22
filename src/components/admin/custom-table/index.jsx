// import styles from "./style.module.scss";
// import Pagination from "../pagination";
// import FormHeader from "../form-header";

// const CustomTable = ({
//   headingText,
//   TableHeading,
//   TableBody,
//   pagination,
//   getData,
//   addButtonLink,
// }) => {
//   return (
//     <main className={styles.custom_table}>
//       <FormHeader
//         buttonText="Əlavə et"
//         buttonImage="/add.svg"
//         width="112px"
//         headingText={headingText}
//         buttonLink={addButtonLink}
//       />
//       <div className={styles.table}>
//         <table>
//           <thead>
//             <TableHeading />
//           </thead>
//           <tbody>
//             <TableBody />
//           </tbody>
//         </table>
//       </div>
//       {pagination && (
//         <Pagination pagination={pagination} getData={getData} pageSize={10} />
//       )}
//     </main>
//   );
// };

// export default CustomTable;
import styles from "./style.module.scss";
import Pagination from "../pagination";
import FormHeader from "../form-header";

const CustomTable = ({
  headingText,
  TableHeading,
  TableBody,
  pagination,
  getData,
  addButtonLink,
}) => {
  return (
    <main className={styles.custom_table}>
      <FormHeader
        buttonText="Əlavə et"
        buttonImage="/add.svg"
        width="112px"
        headingText={headingText}
        buttonLink={addButtonLink}
      />
      <div className={styles.table}>
        <table>
          <thead>
            <TableHeading />
          </thead>
          <tbody>
            <TableBody />
          </tbody>
        </table>
      </div>
      {pagination && (
        <Pagination pagination={pagination} getData={getData} pageSize={10} />
      )}
    </main>
  );
};

export default CustomTable;
