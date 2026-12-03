---
title: "Stepwise Covariate Modeling"
pagefind: true
---

``` r
library(hyperion)
```

# Initial model

An SCM process starts from a model whose `$THETA` records already declare
every covariate effect to be tested. Each candidate is fixed to 0 and named by
its comment.


``` r
mod <- read_model(file.path("scm", "1001.mod"))
mod
```


<strong>NONMEM Model: 1001</strong>

<strong>Problem:</strong> scm template

<strong>Run Status:</strong> Not Run

<strong>Dataset:</strong> data.csv

<strong>Ignore:</strong> @


<strong>Theta Parameters</strong>

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Parameter </th>
   <th style="text-align:right;"> Initial </th>
   <th style="text-align:right;"> Lower </th>
   <th style="text-align:left;"> Fixed </th>
   <th style="text-align:left;"> Comment </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> THETA1 </td>
   <td style="text-align:right;"> 3 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:left;"> No </td>
   <td style="text-align:left;"> TVCL (L/h) </td>
  </tr>
  <tr>
   <td style="text-align:left;"> THETA2 </td>
   <td style="text-align:right;"> 20 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:left;"> No </td>
   <td style="text-align:left;"> TVV (L) </td>
  </tr>
  <tr>
   <td style="text-align:left;"> THETA3 </td>
   <td style="text-align:right;"> 1.2 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:left;"> No </td>
   <td style="text-align:left;"> TVKA (1/h) </td>
  </tr>
  <tr>
   <td style="text-align:left;"> THETA4 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:right;"> NA </td>
   <td style="text-align:left;"> <span style="color: #DD0000;">Yes</span> </td>
   <td style="text-align:left;"> WT_CL (cov) </td>
  </tr>
  <tr>
   <td style="text-align:left;"> THETA5 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:right;"> NA </td>
   <td style="text-align:left;"> <span style="color: #DD0000;">Yes</span> </td>
   <td style="text-align:left;"> CRCL_CL (cov) </td>
  </tr>
  <tr>
   <td style="text-align:left;"> THETA6 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:right;"> NA </td>
   <td style="text-align:left;"> <span style="color: #DD0000;">Yes</span> </td>
   <td style="text-align:left;"> WT_V (cov) </td>
  </tr>
</tbody>
</table>


<strong>Omega Parameters</strong>

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Parameter </th>
   <th style="text-align:right;"> Initial </th>
   <th style="text-align:left;"> Fixed </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> OMEGA(1,1) </td>
   <td style="text-align:right;"> 0.1 </td>
   <td style="text-align:left;"> No </td>
  </tr>
  <tr>
   <td style="text-align:left;"> OMEGA(2,2) </td>
   <td style="text-align:right;"> 0.1 </td>
   <td style="text-align:left;"> No </td>
  </tr>
</tbody>
</table>


<strong>Sigma Parameters</strong>

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Parameter </th>
   <th style="text-align:right;"> Initial </th>
   <th style="text-align:left;"> Fixed </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> SIGMA(1,1) </td>
   <td style="text-align:right;"> 0.02 </td>
   <td style="text-align:left;"> No </td>
  </tr>
</tbody>
</table>


# SCM config

## Initialize and read a config

`init_scm()` writes the config, `<stem>scm.toml`, and returns its path.
`read_scm()` creates a reference to the config file. Printing it or accessing
its fields reads the current saved values. Assignments save immediately.


``` r
dir.create("scm-demo")
file.copy(
  c(file.path("scm", "1001.mod"), file.path("scm", "data.csv")),
  "scm-demo"
)
#> [1] TRUE TRUE

config <- init_scm(
  file.path("scm-demo", "1001.mod"),
  effects = list(
    "WT_CL",
    list(name = "WT_V", type = "categorical", initial = 1, lower = 0, upper = 5)
  )
)
#> ✔ SCM config written: 'scm-demo/scm/1001scm.toml'
#> ℹ SCM directory: 'scm-demo/scm/1001'
#> Read it with `read_scm()`.
#> `check_scm()` shows what a submit would do; `submit_scm_to_slurm()` runs it.
scm <- read_scm(config)
```


``` r
scm
```


<strong>SCM: 1001</strong>

<strong>Model:</strong> scm-demo/1001.mod

<strong>Config:</strong> scm-demo/scm/1001scm.toml

<strong>Direction:</strong> forward -> backward

<strong>Alphas:</strong> forward = 0.05, backward = 0.001

<strong>Retries:</strong> 3 per failed fit, jittered 5%

<strong>Covariance step:</strong> off in the round fits, on in the forward model's re-fit, on in the final model's re-fit

<strong>Rounds:</strong> all


<strong>Candidates</strong>

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Effect </th>
   <th style="text-align:left;"> Type </th>
   <th style="text-align:right;"> Initial </th>
   <th style="text-align:right;"> Lower </th>
   <th style="text-align:right;"> Upper </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> WT_CL </td>
   <td style="text-align:left;"> continuous </td>
   <td style="text-align:right;"> NA </td>
   <td style="text-align:right;"> NA </td>
   <td style="text-align:right;"> NA </td>
  </tr>
  <tr>
   <td style="text-align:left;"> WT_V </td>
   <td style="text-align:left;"> categorical </td>
   <td style="text-align:right;"> 1 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:right;"> 5 </td>
  </tr>
</tbody>
</table>


## Add, update, and remove effects

`add_scm_effect()`, `update_scm_effect()`, and `remove_scm_effect()` edit the
candidate effects in the config file. They accept a path or an SCM object;
changes are saved immediately, and existing references see them without
reassignment or rereading.


``` r
scm |>
  add_scm_effect("CRCL_CL", initial = 0.5) |>
  update_scm_effect("WT_V", upper = 10) |>
  remove_scm_effect("WT_CL")
#> ✔ Added CRCL_CL in 'scm-demo/scm/1001scm.toml'
#> ✔ Updated WT_V in 'scm-demo/scm/1001scm.toml'
#> ✔ Removed WT_CL in 'scm-demo/scm/1001scm.toml'
scm$covariates$effects
#> [[1]]
#> <ScmEffect> WT_V: categorical, initial = 1, lower = 0, upper = 10
#> 
#> [[2]]
#> <ScmEffect> CRCL_CL: continuous, initial = 0.5
```

## Update settings

`update_scm_settings()` writes the settings it is given and leaves the others
unchanged.


``` r
scm$forward_alpha <- 0.01
update_scm_settings(scm, num_rounds = 2)
#> ✔ Set num_rounds in 'scm-demo/scm/1001scm.toml'
scm
```


<strong>SCM: 1001</strong>

<strong>Model:</strong> scm-demo/1001.mod

<strong>Config:</strong> scm-demo/scm/1001scm.toml

<strong>Direction:</strong> forward -> backward

<strong>Alphas:</strong> forward = 0.01, backward = 0.001

<strong>Retries:</strong> 3 per failed fit, jittered 5%

<strong>Covariance step:</strong> off in the round fits, on in the forward model's re-fit, on in the final model's re-fit

<strong>Rounds:</strong> pause after 2


<strong>Candidates</strong>

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Effect </th>
   <th style="text-align:left;"> Type </th>
   <th style="text-align:right;"> Initial </th>
   <th style="text-align:right;"> Lower </th>
   <th style="text-align:right;"> Upper </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> WT_V </td>
   <td style="text-align:left;"> categorical </td>
   <td style="text-align:right;"> 1 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:right;"> 10 </td>
  </tr>
  <tr>
   <td style="text-align:left;"> CRCL_CL </td>
   <td style="text-align:left;"> continuous </td>
   <td style="text-align:right;"> 0.5 </td>
   <td style="text-align:right;"> NA </td>
   <td style="text-align:right;"> NA </td>
  </tr>
</tbody>
</table>


Use `as.list(scm)` to take a detached snapshot. Changing that list or an
extracted effect does not write to the file; assigning back through `scm`
does, including nested assignments such as
`scm$covariates$effects[[1]]@initial <- 0.5`. File writes validate the changed
settings and effect definitions; `check_scm()` checks the complete plan
against the model before submission.

## Check the plan

`check_scm()` resolves the config to its plan without writing or running
anything.


``` r
check_scm(scm)
```


<strong>SCM Plan: scm-demo/scm/1001</strong>

<strong>Model:</strong> scm-demo/1001.mod

<strong>Direction:</strong> forward -&gt; backward

<strong>Alphas:</strong> forward = 0.01, backward = 0.001

<strong>Retries:</strong> 3 per failed fit, jittered 5%

<strong>Covariance step:</strong> off in the round fits

<strong>Forward fit:</strong> re-fit the forward model with the cov step on

<strong>Final fit:</strong> re-fit the final model with the cov step on

<strong>Rounds:</strong> pause after 2 (resumable)

<strong>Max models:</strong> 7 (incl. reference fit, excl. retries)


<strong>Candidates</strong>

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Effect </th>
   <th style="text-align:left;"> Theta </th>
   <th style="text-align:left;"> Type </th>
   <th style="text-align:right;"> Initial </th>
   <th style="text-align:right;"> Fixed </th>
   <th style="text-align:right;"> Lower </th>
   <th style="text-align:right;"> Upper </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> CRCL_CL </td>
   <td style="text-align:left;"> THETA(5) </td>
   <td style="text-align:left;"> continuous </td>
   <td style="text-align:right;"> 0.5 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:right;">  </td>
   <td style="text-align:right;">  </td>
  </tr>
  <tr>
   <td style="text-align:left;"> WT_V </td>
   <td style="text-align:left;"> THETA(6) </td>
   <td style="text-align:left;"> categorical </td>
   <td style="text-align:right;"> 1 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:right;"> 10 </td>
  </tr>
</tbody>
</table>

<span style="color: #9A6700;">&#x26A0;</span> cov_step is off: the initial model's $COVARIANCE record will be removed from the round models


# Running an SCM process

## Submit to SLURM

`submit_scm_to_slurm()` queues the driver job, which submits the model fits
and waits for them.


``` r
submit_scm_to_slurm(scm, partition = "cpu")
#> ✔ Submitted the SCM process as slurm job 4242 (scm_1001)
#> ℹ Log: .slurm-logs/scm_1001_4242.out
#> Follow it with `get_scm_status("scm-demo/scm/1001scm.toml")`;
#> stop it with `stop_scm("scm-demo/scm/1001scm.toml")`.
```

## Follow, stop, and resume

`get_scm_status()` reads where the process stands. `stop_scm()` pauses it, and
submitting the config again resumes it.


``` r
get_scm_status(scm)
stop_scm(scm)
submit_scm_to_slurm(scm) # resumes
submit_scm_to_slurm(scm, overwrite = TRUE) # starts over
```

# SCM results

## Status and summary

`get_scm_status()` and `summary()` return the process record and print it as
facts and tables.


``` r
done <- read_scm(file.path("scm-complete", "scm", "1001scm.toml"))
get_scm_status(done)
```


<strong>SCM Status: scm-complete/scm/1001</strong>

<strong>Model:</strong> scm-complete/1001.mod

<strong>Status:</strong> <span style="color: #1A7F37;">completed</span> · 5 rounds complete

<strong>Direction:</strong> forward -&gt; backward

<strong>Alphas:</strong> forward = 0.05, backward = 0.001

<strong>Covariance step:</strong> off in the round fits

<strong>Candidates:</strong> WT_CL, CRCL_CL, WT_V


<strong>Models</strong>

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Model </th>
   <th style="text-align:left;"> File </th>
   <th style="text-align:right;"> OFV </th>
   <th style="text-align:left;"> Covariates </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> Base model </td>
   <td style="text-align:left;"> base/1001_base.mod </td>
   <td style="text-align:right;"> 1000.000 </td>
   <td style="text-align:left;"> none </td>
  </tr>
  <tr>
   <td style="text-align:left;"> Forward model </td>
   <td style="text-align:left;"> forward_final/1001_scm_forward_final.mod </td>
   <td style="text-align:right;"> 973.800 </td>
   <td style="text-align:left;"> WT_CL, CRCL_CL </td>
  </tr>
  <tr>
   <td style="text-align:left;"> Final model </td>
   <td style="text-align:left;"> final/1001_scm_final.mod </td>
   <td style="text-align:right;"> 979.500 </td>
   <td style="text-align:left;"> WT_CL </td>
  </tr>
</tbody>
</table>


<br>

<strong>Forward round 1</strong>

<span style="color: #1A7F37;">&#x2714;</span> added WT_CL (p = 7.744e-6, dOFV = -20.000)

<strong>Reference:</strong> base/1001_base.mod (OFV 1000.000)

<strong>Retained:</strong> WT_CL

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Candidate </th>
   <th style="text-align:right;"> OFV </th>
   <th style="text-align:right;"> dOFV </th>
   <th style="text-align:right;"> p-value </th>
   <th style="text-align:left;"> Significant </th>
   <th style="text-align:left;"> Result </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> WT_CL </td>
   <td style="text-align:right;"> 980.000 </td>
   <td style="text-align:right;"> -20.000 </td>
   <td style="text-align:right;"> 7.74e-06 </td>
   <td style="text-align:left;"> Yes </td>
   <td style="text-align:left;"> <span style="color: #1A7F37;">added</span> </td>
  </tr>
  <tr>
   <td style="text-align:left;"> CRCL_CL </td>
   <td style="text-align:right;"> 996.000 </td>
   <td style="text-align:right;"> -4.000 </td>
   <td style="text-align:right;"> 0.046 </td>
   <td style="text-align:left;"> Yes </td>
   <td style="text-align:left;">  </td>
  </tr>
  <tr>
   <td style="text-align:left;"> WT_V </td>
   <td style="text-align:right;"> 999.000 </td>
   <td style="text-align:right;"> -1.000 </td>
   <td style="text-align:right;"> 0.317 </td>
   <td style="text-align:left;"> No </td>
   <td style="text-align:left;">  </td>
  </tr>
</tbody>
</table>


<br>

<strong>Forward round 2</strong>

<span style="color: #1A7F37;">&#x2714;</span> added CRCL_CL (p = 1.431e-2, dOFV = -6.000) [1 retry]

<strong>Reference:</strong> forward_round1/1001_wt_cl.mod (OFV 980.000)

<strong>Retained:</strong> WT_CL, CRCL_CL

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Candidate </th>
   <th style="text-align:right;"> OFV </th>
   <th style="text-align:right;"> dOFV </th>
   <th style="text-align:right;"> p-value </th>
   <th style="text-align:left;"> Significant </th>
   <th style="text-align:left;"> Result </th>
   <th style="text-align:right;"> Attempts </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> CRCL_CL </td>
   <td style="text-align:right;"> 974.000 </td>
   <td style="text-align:right;"> -6.000 </td>
   <td style="text-align:right;"> 0.014 </td>
   <td style="text-align:left;"> Yes </td>
   <td style="text-align:left;"> <span style="color: #1A7F37;">added</span> </td>
   <td style="text-align:right;">  </td>
  </tr>
  <tr>
   <td style="text-align:left;"> WT_V </td>
   <td style="text-align:right;"> 978.500 </td>
   <td style="text-align:right;"> -1.500 </td>
   <td style="text-align:right;"> 0.221 </td>
   <td style="text-align:left;"> No </td>
   <td style="text-align:left;">  </td>
   <td style="text-align:right;"> 2 </td>
  </tr>
</tbody>
</table>


<br>

<strong>Forward round 3</strong>

<span style="color: #0969DA;">&#x2139;</span> no covariate candidate significant at alpha = 0.05; forward selection stopped

<strong>Reference:</strong> forward_round2/1001_crcl_cl.mod (OFV 974.000)

<strong>Retained:</strong> WT_CL, CRCL_CL

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Candidate </th>
   <th style="text-align:right;"> OFV </th>
   <th style="text-align:right;"> dOFV </th>
   <th style="text-align:right;"> p-value </th>
   <th style="text-align:left;"> Significant </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> WT_V </td>
   <td style="text-align:right;"> 973.000 </td>
   <td style="text-align:right;"> -1.000 </td>
   <td style="text-align:right;"> 0.317 </td>
   <td style="text-align:left;"> No </td>
  </tr>
</tbody>
</table>


<br>

<strong>Backward round 1</strong>

<span style="color: #1A7F37;">&#x2714;</span> dropped CRCL_CL (p = 1.431e-2, dOFV = +6.000)

<strong>Reference:</strong> forward_round2/1001_crcl_cl.mod (OFV 974.000)

<strong>Retained:</strong> WT_CL

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Candidate </th>
   <th style="text-align:right;"> OFV </th>
   <th style="text-align:right;"> dOFV </th>
   <th style="text-align:right;"> p-value </th>
   <th style="text-align:left;"> Significant </th>
   <th style="text-align:left;"> Result </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> CRCL_CL </td>
   <td style="text-align:right;"> 980.000 </td>
   <td style="text-align:right;"> +6.000 </td>
   <td style="text-align:right;"> 0.014 </td>
   <td style="text-align:left;"> No </td>
   <td style="text-align:left;"> <span style="color: #1A7F37;">dropped</span> </td>
  </tr>
  <tr>
   <td style="text-align:left;"> WT_CL </td>
   <td style="text-align:right;"> 995.000 </td>
   <td style="text-align:right;"> +21.000 </td>
   <td style="text-align:right;"> 4.59e-06 </td>
   <td style="text-align:left;"> Yes </td>
   <td style="text-align:left;"> kept </td>
  </tr>
</tbody>
</table>


<br>

<strong>Backward round 2</strong>

<span style="color: #0969DA;">&#x2139;</span> every covariate candidate significant at alpha = 0.001; backward elimination stopped

<strong>Reference:</strong> backward_round1/1001_crcl_cl.mod (OFV 980.000)

<strong>Retained:</strong> WT_CL

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Candidate </th>
   <th style="text-align:right;"> OFV </th>
   <th style="text-align:right;"> dOFV </th>
   <th style="text-align:right;"> p-value </th>
   <th style="text-align:left;"> Significant </th>
   <th style="text-align:left;"> Result </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> WT_CL </td>
   <td style="text-align:right;"> 1000.000 </td>
   <td style="text-align:right;"> +20.000 </td>
   <td style="text-align:right;"> 7.74e-06 </td>
   <td style="text-align:left;"> Yes </td>
   <td style="text-align:left;"> kept </td>
  </tr>
</tbody>
</table>


Use `round` and `candidate` to narrow the summary, and `long`, `timing`, and
`files` to add detail:


``` r
summary(done, round = "forward_round1", long = TRUE)
```


<strong>SCM Summary: scm-complete/scm/1001</strong>

<strong>Model:</strong> scm-complete/1001.mod

<strong>Status:</strong> <span style="color: #1A7F37;">completed</span> · 5 rounds complete

<strong>Direction:</strong> forward -&gt; backward

<strong>Alphas:</strong> forward = 0.05, backward = 0.001

<strong>Covariance step:</strong> off in the round fits

<strong>Candidates:</strong> WT_CL, CRCL_CL, WT_V

<strong>Path:</strong> +WT_CL (forward 1) -&gt; +CRCL_CL (forward 2) -&gt; -CRCL_CL (backward 1) =&gt; WT_CL


<strong>Models</strong>

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Model </th>
   <th style="text-align:left;"> File </th>
   <th style="text-align:right;"> OFV </th>
   <th style="text-align:left;"> Covariates </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> Base model </td>
   <td style="text-align:left;"> base/1001_base.mod </td>
   <td style="text-align:right;"> 1000.000 </td>
   <td style="text-align:left;"> none </td>
  </tr>
  <tr>
   <td style="text-align:left;"> Forward model </td>
   <td style="text-align:left;"> forward_final/1001_scm_forward_final.mod </td>
   <td style="text-align:right;"> 973.800 </td>
   <td style="text-align:left;"> WT_CL, CRCL_CL </td>
  </tr>
  <tr>
   <td style="text-align:left;"> Final model </td>
   <td style="text-align:left;"> final/1001_scm_final.mod </td>
   <td style="text-align:right;"> 979.500 </td>
   <td style="text-align:left;"> WT_CL </td>
  </tr>
</tbody>
</table>


<br>

<strong>Forward round 1</strong>

<span style="color: #1A7F37;">&#x2714;</span> added WT_CL (p = 7.744e-6, dOFV = -20.000)

<strong>Reference:</strong> base/1001_base.mod (OFV 1000.000)

<strong>Retained before:</strong> none

<strong>Retained after:</strong> WT_CL

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Candidate </th>
   <th style="text-align:right;"> OFV </th>
   <th style="text-align:right;"> dOFV </th>
   <th style="text-align:right;"> p-value </th>
   <th style="text-align:left;"> Significant </th>
   <th style="text-align:left;"> Result </th>
   <th style="text-align:left;"> Estimate </th>
   <th style="text-align:left;"> 95% CI </th>
   <th style="text-align:right;"> df </th>
   <th style="text-align:right;"> Attempts </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> WT_CL </td>
   <td style="text-align:right;"> 980.000 </td>
   <td style="text-align:right;"> -20.000 </td>
   <td style="text-align:right;"> 7.74e-06 </td>
   <td style="text-align:left;"> Yes </td>
   <td style="text-align:left;"> <span style="color: #1A7F37;">added</span> </td>
   <td style="text-align:left;"> 0.250 (N/A) </td>
   <td style="text-align:left;"> N/A </td>
   <td style="text-align:right;"> 1 </td>
   <td style="text-align:right;"> 1 </td>
  </tr>
  <tr>
   <td style="text-align:left;"> CRCL_CL </td>
   <td style="text-align:right;"> 996.000 </td>
   <td style="text-align:right;"> -4.000 </td>
   <td style="text-align:right;"> 0.046 </td>
   <td style="text-align:left;"> Yes </td>
   <td style="text-align:left;">  </td>
   <td style="text-align:left;"> 0.150 (N/A) </td>
   <td style="text-align:left;"> N/A </td>
   <td style="text-align:right;"> 1 </td>
   <td style="text-align:right;"> 1 </td>
  </tr>
  <tr>
   <td style="text-align:left;"> WT_V </td>
   <td style="text-align:right;"> 999.000 </td>
   <td style="text-align:right;"> -1.000 </td>
   <td style="text-align:right;"> 0.317 </td>
   <td style="text-align:left;"> No </td>
   <td style="text-align:left;">  </td>
   <td style="text-align:left;"> 0.050 (N/A) </td>
   <td style="text-align:left;"> N/A </td>
   <td style="text-align:right;"> 1 </td>
   <td style="text-align:right;"> 1 </td>
  </tr>
</tbody>
</table>


<strong>Attempts</strong>

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Candidate </th>
   <th style="text-align:left;"> Model </th>
   <th style="text-align:left;"> Outcome </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> WT_CL </td>
   <td style="text-align:left;"> forward_round1/1001_wt_cl.mod </td>
   <td style="text-align:left;"> succeeded </td>
  </tr>
  <tr>
   <td style="text-align:left;"> CRCL_CL </td>
   <td style="text-align:left;"> forward_round1/1001_crcl_cl.mod </td>
   <td style="text-align:left;"> succeeded </td>
  </tr>
  <tr>
   <td style="text-align:left;"> WT_V </td>
   <td style="text-align:left;"> forward_round1/1001_wt_v.mod </td>
   <td style="text-align:left;"> succeeded </td>
  </tr>
</tbody>
</table>


## Get a fitted model

`get_scm_model()` reads one of the process's fits as a `hyperion_nonmem_model`,
so `summary()` and the parameter functions work on it.


``` r
final <- get_scm_model(done, "final")
final
```


<strong>NONMEM Model: 1001_scm_final</strong>

<strong>Problem:</strong> scm template

<strong>Run Status:</strong> Run

<strong>Dataset:</strong> ../../../data.csv

<strong>Ignore:</strong> @


<strong>Theta Parameters</strong>

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Parameter </th>
   <th style="text-align:right;"> Initial </th>
   <th style="text-align:right;"> Lower </th>
   <th style="text-align:left;"> Fixed </th>
   <th style="text-align:left;"> Comment </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> THETA1 </td>
   <td style="text-align:right;"> 3.1 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:left;"> No </td>
   <td style="text-align:left;"> TVCL (L/h) </td>
  </tr>
  <tr>
   <td style="text-align:left;"> THETA2 </td>
   <td style="text-align:right;"> 21 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:left;"> No </td>
   <td style="text-align:left;"> TVV (L) </td>
  </tr>
  <tr>
   <td style="text-align:left;"> THETA3 </td>
   <td style="text-align:right;"> 1.3 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:left;"> No </td>
   <td style="text-align:left;"> TVKA (1/h) </td>
  </tr>
  <tr>
   <td style="text-align:left;"> THETA4 </td>
   <td style="text-align:right;"> 0.25 </td>
   <td style="text-align:right;"> NA </td>
   <td style="text-align:left;"> No </td>
   <td style="text-align:left;"> WT_CL (cov) </td>
  </tr>
  <tr>
   <td style="text-align:left;"> THETA5 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:right;"> NA </td>
   <td style="text-align:left;"> <span style="color: #DD0000;">Yes</span> </td>
   <td style="text-align:left;"> CRCL_CL (cov) </td>
  </tr>
  <tr>
   <td style="text-align:left;"> THETA6 </td>
   <td style="text-align:right;"> 0 </td>
   <td style="text-align:right;"> NA </td>
   <td style="text-align:left;"> <span style="color: #DD0000;">Yes</span> </td>
   <td style="text-align:left;"> WT_V (cov) </td>
  </tr>
</tbody>
</table>


<strong>Omega Parameters</strong>

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Parameter </th>
   <th style="text-align:right;"> Initial </th>
   <th style="text-align:left;"> Fixed </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> OMEGA(1,1) </td>
   <td style="text-align:right;"> 0.08 </td>
   <td style="text-align:left;"> No </td>
  </tr>
  <tr>
   <td style="text-align:left;"> OMEGA(2,2) </td>
   <td style="text-align:right;"> 0.085 </td>
   <td style="text-align:left;"> No </td>
  </tr>
</tbody>
</table>


<strong>Sigma Parameters</strong>

<table class="table table-striped">
 <thead>
  <tr>
   <th style="text-align:left;"> Parameter </th>
   <th style="text-align:right;"> Initial </th>
   <th style="text-align:left;"> Fixed </th>
  </tr>
 </thead>
<tbody>
  <tr>
   <td style="text-align:left;"> SIGMA(1,1) </td>
   <td style="text-align:right;"> 0.018 </td>
   <td style="text-align:left;"> No </td>
  </tr>
</tbody>
</table>


Pass a round and a `candidate` to get one effect's fit:


``` r
get_model_name(get_scm_model(done, "forward_round2", candidate = "WT_V"))
#> [1] "1001_wt_v_try2"
```

## SCM lineage

`get_scm_lineage()` builds the lineage tree of the process's fits. The tree
can be passed to `hyperion.tables::apply_summary_spec()` for a run summary
table of the process.


``` r
get_scm_lineage(done)
```


<strong>Hyperion Model Tree</strong>

ℹ️ <strong>Models:</strong> 12

- <strong style="color:blue">scm-complete/scm/1001/base/1001_base</strong> <span style="color:teal">scm, reference</span> <span style="color:gray">|</span> <span style="color:gray">base model</span>
  - <span style="color:orange">scm-complete/scm/1001/forward_round1/1001_wt_cl</span> <span style="color:teal">scm, forward_round1, selected</span> <span style="color:gray">|</span> <span style="color:gray">add WT_CL</span>
    - <span style="color:orange">scm-complete/scm/1001/forward_round2/1001_crcl_cl</span> <span style="color:teal">scm, forward_round2, selected</span> <span style="color:gray">|</span> <span style="color:gray">add CRCL_CL</span>
      - <span style="color:green">scm-complete/scm/1001/forward_round3/1001_wt_v</span> <span style="color:teal">scm, forward_round3</span> <span style="color:gray">|</span> <span style="color:gray">add WT_V</span>
      - <span style="color:green">scm-complete/scm/1001/backward_round1/1001_wt_cl</span> <span style="color:teal">scm, backward_round1</span> <span style="color:gray">|</span> <span style="color:gray">drop WT_CL</span>
      - <span style="color:orange">scm-complete/scm/1001/backward_round1/1001_crcl_cl</span> <span style="color:teal">scm, backward_round1, selected</span> <span style="color:gray">|</span> <span style="color:gray">drop CRCL_CL</span>
        - <span style="color:green">scm-complete/scm/1001/backward_round2/1001_wt_cl</span> <span style="color:teal">scm, backward_round2</span> <span style="color:gray">|</span> <span style="color:gray">drop WT_CL</span>
    - <span style="color:green">scm-complete/scm/1001/forward_round2/1001_wt_v_try2</span> <span style="color:teal">scm, forward_round2, retry</span> <span style="color:gray">|</span> <span style="color:gray">add WT_V</span>
  - <span style="color:green">scm-complete/scm/1001/forward_round1/1001_crcl_cl</span> <span style="color:teal">scm, forward_round1</span> <span style="color:gray">|</span> <span style="color:gray">add CRCL_CL</span>
  - <span style="color:green">scm-complete/scm/1001/forward_round1/1001_wt_v</span> <span style="color:teal">scm, forward_round1</span> <span style="color:gray">|</span> <span style="color:gray">add WT_V</span>
  - <span style="color:green">scm-complete/scm/1001/forward_final/1001_scm_forward_final</span> <span style="color:teal">scm, forward_final</span> <span style="color:gray">|</span> <span style="color:gray">forward model</span>
  - <span style="color:green">scm-complete/scm/1001/final/1001_scm_final</span> <span style="color:teal">scm, final</span> <span style="color:gray">|</span> <span style="color:gray">final model</span>
