const drawScatterplot = (data) => {

    //Set the dimensions and margins of the chart area
    const svg = d3.select("#scatterplot")
        .append("svg")
        .attr("viewBox", `0 0 ${width} ${height}`); // Responsive SVG

    innerChartS = svg
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);
    
    //Set up x and y scales using data extent
    const xExtent = d3.extent(data, d => d.star);

    const xScaleS = d3.scaleLinear()
        .domain([xExtent[0] - 0.5, xExtent[1] + 0.5])
        .range([0, innerWidth]);

    const yScaleS = d3.scaleLinear()
        .domain([0, 2600])
        .range([innerHeight, 0]);    

    //Set up color scale
    colorScale
        .domain(data.map(d => d.screenTech)) // Get unique screenTech values
        .range(d3.schemeCategory10); // Use a predefined color scheme

    //Draw circles
    innerChartS.selectAll("circle")
        .data(data)
        .join("circle")
        .attr("cx", d => xScaleS(d.star))
        .attr("cy", d => yScaleS(d.energyConsumption))
        .attr("r", 4)
        .attr("fill", d => colorScale(d.screenTech))
        .attr("opacity", 0.5);

    // Add bottom axis
    const bottomAxis = d3.axisBottom(xScaleS);

    innerChartS.append("g")
        .attr("transform", `translate(0,${innerHeight})`)
        .call(bottomAxis);

    svg.append("text")
        .text("Star Rating")
        .attr("text-anchor", "end")
        .attr("x", width - 20)
        .attr("y", height - 5)
        .attr("class", "axis-label");

    // Add left axis
    const leftAxis = d3.axisLeft(yScaleS);
    innerChartS.append("g")
        .call(leftAxis);

    svg.append("text")
    .attr("class", "axis-label")
    .attr("text-anchor", "middle")
    .attr("transform", `translate(20, ${innerHeight / 2}) rotate(-90)`)
    .text("Labelled Energy Consumption (kWh/year)");
  

    // Add a legend on the right-hand side
    const legend = svg.append("g")
        .attr('class', 'legend')
        .attr('transform', `translate(${width - 140}, ${margin.top})`);

    const uniqueTechs = [...new Set(data.map(d => d.screenTech))];

    uniqueTechs.forEach((tech, i) => {
        const g = legend.append("g").attr('transform', `translate(0, ${i * 22})`);
        g.append("rect")
            .attr("width", 12)
            .attr("height", 12)
            .attr("fill", colorScale(tech));
        g.append("text")
            .attr("x", 18)
            .attr("y", 10)
            .text(tech)
            .attr('class', 'axis-label');
    });

    
    
}



