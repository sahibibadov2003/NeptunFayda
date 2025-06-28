import styles from "./style.module.scss";
function Pagination({ pagination, getData, pageSize }) {
  const setPage = (page) => {
    if (!page || page > pagination.totalPages) return;
    getData(`pageNumber=${page}&pageSize=${pageSize}`);
  };

  const renderPageNumbers = () => {
    const totalPages = pagination.totalPages;
    const currentPage = pagination.pageNumber;
    const pageNumbers = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(
          <div
            key={i}
            className={`${styles.page_button} ${
              currentPage === i ? styles.active : ""
            }`}
            onClick={() => setPage(i)}
          >
            <span>{i}</span>
          </div>
        );
      }
      return pageNumbers;
    }

    pageNumbers.push(
      <div
        key={1}
        className={`${styles.page_button} ${
          currentPage === 1 ? styles.active : ""
        }`}
        onClick={() => setPage(1)}
      >
        <span>1</span>
      </div>
    );

    if (currentPage > 3) {
      pageNumbers.push(
        <div key="start-dots" className={`${styles.dots} ${styles.disabled}`}>
          <span>...</span>
        </div>
      );
    }

    for (let i = currentPage - 1; i <= currentPage + 1; i++) {
      if (i > 1 && i < totalPages) {
        pageNumbers.push(
          <div
            key={i}
            className={`${styles.page_button} ${
              currentPage === i ? styles.active : ""
            }`}
            onClick={() => setPage(i)}
          >
            <span>{i}</span>
          </div>
        );
      }
    }

    if (currentPage < totalPages - 2) {
      pageNumbers.push(
        <div key="end-dots" className={`${styles.dots} ${styles.disabled}`}>
          <span>...</span>
        </div>
      );
    }

    pageNumbers.push(
      <div
        key={totalPages}
        className={`${styles.page_button} ${
          currentPage === totalPages ? styles.active : ""
        }`}
        onClick={() => setPage(totalPages)}
      >
        <span>{totalPages}</span>
      </div>
    );

    return pageNumbers;
  };

  return (
    <div className={styles.pagination}>
      <div
        className={styles.previous}
        onClick={() => setPage(pagination.pageNumber - 1)}
        style={{
          visibility:
            pagination.pageNumber === 1 || pagination.totalPages === 0
              ? "hidden"
              : "visible",
        }}
      >
        <img src="/left-arrow.svg" alt="" />
        <span>Əvvəlki</span>
      </div>
      <div className={styles.pagination_numbers}>{renderPageNumbers()}</div>
      <div
        className={styles.next}
        onClick={() => setPage(pagination.pageNumber + 1)}
        style={{
          visibility:
            pagination.pageNumber === pagination.totalPages ||
            pagination.totalPages === 0
              ? "hidden"
              : "visible",
        }}
      >
        <span>Növbəti</span>
        <img src="/right-arrow.svg" alt="" />
      </div>
    </div>
  );
}

export default Pagination;
