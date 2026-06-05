chrome.storage.local.get(
    ["sites"],
    (data) => {

        const sites =
            data.sites || {};

        const labels =
            Object.keys(sites);

        const values =
            Object.values(sites)
                .map(
                    site =>
                        Math.round(
                            site.time / 1000
                        )
                );

        let productiveTime = 0;

        let unproductiveTime = 0;

        let maxSite = "";

        let maxTime = 0;

        Object.entries(sites)
            .forEach(([site, info]) => {

                if (
                    info.category ===
                    "Productive"
                ) {

                    productiveTime +=
                        info.time;

                } else {

                    unproductiveTime +=
                        info.time;
                }

                if (
                    info.time > maxTime
                ) {

                    maxTime =
                        info.time;

                    maxSite =
                        site;
                }

            });

        const total =
            productiveTime +
            unproductiveTime;

        const productivity =
            total > 0
                ? (
                    productiveTime /
                    total
                ) * 100
                : 0;

        document
            .getElementById(
                "productiveTime"
            )
            .innerText =
            `Productive Time: ${
                Math.round(
                    productiveTime /
                    1000
                )
            } sec`;

        document
            .getElementById(
                "unproductiveTime"
            )
            .innerText =
            `Unproductive Time: ${
                Math.round(
                    unproductiveTime /
                    1000
                )
            } sec`;

        document
            .getElementById(
                "percentage"
            )
            .innerText =
            `Productivity: ${
                productivity.toFixed(
                    2
                )
            }%`;

        document
            .getElementById(
                "mostVisited"
            )
            .innerText =
            `Most Visited: ${
                maxSite
            }`;

        new Chart(

            document
                .getElementById(
                    "chart"
                ),

            {

                type: "bar",

                data: {

                    labels,

                    datasets: [

                        {

                            label:
                                "Time (Seconds)",

                            data:
                                values

                        }

                    ]

                }

            }

        );

    }
);